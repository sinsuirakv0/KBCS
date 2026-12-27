"""Only the structure export protocol needed by the automatic checkpoint lane."""
import gzip
import json
from pathlib import Path

EXPORTER = Path(__file__).resolve().parents[1] / 'ghidra/ExportStructure.java'
SCHEMA = 1
MAX_ROW = 96 * 1024**2

def structure_header(archive):
    with gzip.open(archive, 'rb') as stream:
        header = json.loads(stream.readline(MAX_ROW))
    if header.get('type') != 'program' or header.get('schema') != SCHEMA:
        raise ValueError('Unsupported Ghidra structure export')
    return header
