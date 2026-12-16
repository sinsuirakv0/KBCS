use super::*;

fn press_slot(battle: &mut Battle) {
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ..Default::default()
        })
        .unwrap();
    tick(battle, 5);
}

fn unit() -> Profile {
    let mut raw = [0; 119];
    raw[..6].copy_from_slice(&[1200, 1, 9, 100, 8, 300]);
    raw[13] = 2;
    raw[55] = -1;
    raw[63] = 1;
    raw[110] = -1;
    profile(&raw, 0, 2)
}

fn summon(battle: &Battle) -> [i32; 5] {
    battle
        .hud(
            &render::Layout {
                zoom: 1.,
                ..Default::default()
            },
            [0, 0],
        )
        .unwrap()
        .summons[0]
}

#[test]
fn summon_brightness_uses_display_age_not_preparation_wait() {
    for speed in [1, 2, 3] {
        let mut c = config();
        c.screen.present[0] = 1;
        c.screen.items = 1;
        c.screen.speed = 3;
        c.state.speed_mode = speed - 1;
        c.state.items_on = i32::from(speed > 1);
        let mut parent = unit();
        parent.definition.cells[110] = 1;
        let mut child = unit();
        child.spawn.raw = 3;
        child.deployment_slot = -1;
        let mut battle = Battle::new(&c, &[parent, child], &[]).unwrap();
        assert_eq!(battle.slot_effects().unwrap()[0], [-1, -1]);
        press_slot(&mut battle);
        let mut wait = summon(&battle)[2];
        assert!(wait > 0);
        while wait > 0 {
            // 表示上のOKは親の存在で決まり、実際の受付より先に表示される。
            assert_eq!(summon(&battle), [1, 1, wait, 0, 255]);
            assert_eq!(battle.slot_effects().unwrap()[0], [0, -1]);
            tick(&mut battle, 1);
            wait = (wait - speed).max(0);
        }
        assert_eq!(summon(&battle), [1, 1, 0, 0, 255]);
        for (age, brightness) in [(9, 224), (18, 193), (27, 224), (36, 255)] {
            tick(&mut battle, 9);
            assert_eq!(battle.slot_effects().unwrap()[0], [age, -1]);
            assert_eq!(summon(&battle)[4], brightness);
        }
        battle
            .advance(&battle_screen::Input {
                control: 2,
                ticks: 10,
                ..Default::default()
            })
            .unwrap();
        assert_eq!(battle.slot_effects().unwrap()[0], [36, -1]);
    }
}

#[test]
fn ready_effect_is_once_per_eligible_production_for_ability_talent_and_orb() {
    // 列118のみ、本能72のみ、条件付き本能玉、無関係な効果、効果なし。
    for source in [118, 72, 19, 5, 0, -1] {
        for fixed in [false, true] {
            let mut c = config();
            c.screen.present[0] = 1;
            c.rules.production_periods = [2; 6];
            c.rules.recharge_fixed = i32::from(fixed);
            let mut p = unit();
            p.spawn.form = 2;
            p.recharge = 20;
            p.recharge_plain = 20;
            match source {
                118 => p.definition.cells[118] = 30,
                72 => {
                    p.definition.talent_active[72] = 1;
                    p.definition.talents[72][0] = 30;
                }
                id if id >= 0 => {
                    p.orb_count = 1;
                    p.orbs[0].effect = id;
                }
                _ => {}
            }
            let mut battle = Battle::new(&c, &[p], &[]).unwrap();
            let visible = source == 5 || (!fixed && matches!(source, 118 | 72 | 19));
            tick(&mut battle, 2);
            assert_eq!(battle.slot_effects().unwrap()[0], [-1, -1]);
            press_slot(&mut battle);
            let wait = battle.production().unwrap().0.wait[0];
            assert!(wait > 1);
            tick(&mut battle, wait - 1);
            assert_eq!(battle.slot_effects().unwrap()[0], [-1, -1]);
            for age in 0..=12 {
                tick(&mut battle, 1);
                let expected = if visible && age < 10 { age } else { -1 };
                assert_eq!(
                    battle.slot_effects().unwrap()[0],
                    [-1, expected],
                    "source={source} fixed={fixed} age={age}"
                );
            }
            press_slot(&mut battle);
            let wait = battle.production().unwrap().0.wait[0];
            tick(&mut battle, wait);
            assert_eq!(battle.production().unwrap().0.produced[0], 2);
            assert_eq!(battle.slot_effects().unwrap()[0], [-1, -1]);
        }
    }
}
