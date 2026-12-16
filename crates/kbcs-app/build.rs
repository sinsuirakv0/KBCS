use sha2::{Digest, Sha256};
use std::path::{Path, PathBuf};

fn replay_files(dir: &Path, files: &mut Vec<PathBuf>) {
    for entry in std::fs::read_dir(dir).expect("再生互換IDの参照先がありません") {
        let entry = entry.unwrap();
        let kind = entry.file_type().unwrap();
        let path = entry.path();
        if kind.is_dir() && !entry.file_name().to_string_lossy().starts_with('.') && entry.file_name() != "target" {
            replay_files(&path, files);
        } else if kind.is_file() && path.extension().and_then(|v| v.to_str()).is_some_and(
            |ext| matches!(ext, "rs" | "toml" | "cpp" | "hpp" | "h" | "c" | "inc" | "js" | "mjs" | "json" | "css" | "html" | "csv" | "tsv"),
        ) {
            files.push(path);
        }
    }
}

fn replay_engine_id() {
    let root = PathBuf::from("../..");
    let mut files = vec![root.join("Cargo.lock"), root.join("Cargo.toml")];
    for name in ["crates/kbcs-app", "crates/kbcs-data", "crates/kbcs-bridge", "native/kbcs-core", "ui"] {
        let dir = root.join(name);
        println!("cargo:rerun-if-changed={}", dir.display());
        replay_files(&dir, &mut files);
    }
    if let Some(wasm) = std::env::var_os("KBCS_PHONE_WASM_DIR") {
        let wasm = PathBuf::from(wasm);
        files.push(wasm.join("kbcs_phone.wasm"));
        files.push(wasm.join("kbcs-phone.mjs"));
    }
    files.sort();
    let mut digest = Sha256::new();
    digest.update(b"KBCS battle replay/1");
    for key in ["TARGET", "PROFILE", "CARGO_CFG_TARGET_FEATURE"] {
        let value = std::env::var(key).unwrap_or_default();
        digest.update((value.len() as u64).to_le_bytes());
        digest.update(value.as_bytes());
    }
    for path in files {
        // 互換IDに絶対パスや各環境のファイル時刻を含めない。
        let name = path.strip_prefix(&root).map_or_else(|_| Path::new("phone").join(path.file_name().unwrap()), Path::to_path_buf).to_string_lossy().replace('\\', "/");
        let content = std::fs::read(&path).expect("再生互換IDの参照ファイルを読めません");
        digest.update((name.len() as u64).to_le_bytes());
        digest.update(name.as_bytes());
        digest.update((content.len() as u64).to_le_bytes());
        digest.update(&content);
    }
    println!("cargo:rustc-env=KBCS_REPLAY_ENGINE={:x}", digest.finalize());
}

fn main() {
    replay_engine_id();
    println!("cargo:rerun-if-changed=../../ui");
    println!("cargo:rerun-if-changed=assets");
    println!("cargo:rerun-if-env-changed=KBCS_PHONE_WASM_DIR");
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() != Ok("emscripten") {
        let destination = std::path::PathBuf::from(std::env::var_os("OUT_DIR").unwrap())
            .join("phone-runtime");
        std::fs::create_dir_all(&destination).unwrap();
        let source = std::env::var_os("KBCS_PHONE_WASM_DIR").map(std::path::PathBuf::from);
        for name in ["kbcs-phone.mjs", "kbcs_phone.wasm"] {
            let target = destination.join(name);
            if let Some(source) = &source {
                let file = source.join(name);
                println!("cargo:rerun-if-changed={}", file.display());
                std::fs::copy(file, target).expect("スマホ用のWebAssembly成果物がありません");
            } else if target.exists() {
                std::fs::remove_file(target).unwrap();
            }
        }
    }
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("windows") {
        let output = std::path::PathBuf::from(std::env::var_os("OUT_DIR").unwrap());
        let icon = std::path::PathBuf::from(std::env::var_os("CARGO_MANIFEST_DIR").unwrap())
            .join("assets/app.ico");
        let resource = output.join("app.rc");
        let binary = output.join("app.res");
        std::fs::write(
            &resource,
            format!("1 ICON \"{}\"\n", icon.to_string_lossy().replace('\\', "/")),
        )
        .unwrap();
        let status = std::process::Command::new("llvm-rc")
            .arg("/FO")
            .arg(&binary)
            .arg(&resource)
            .status()
            .expect("llvm-rc is required");
        assert!(status.success(), "application icon compilation failed");
        println!("cargo:rustc-link-arg-bin=kbcs={}", binary.display());
    }
}
