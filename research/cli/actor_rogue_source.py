"""JP16.1.0 の確定した補正だけを、JP15.7.2 の生成済み経路へ追加する。"""


def rogue_damage_source(source: str) -> str:
    def once(old: str, new: str) -> None:
        nonlocal source
        if source.count(old) != 1:
            raise ValueError(f'actor damage anchor mismatch: {old}')
        source = source.replace(old, new)

    # 007111f0 / 00714214 / 00711588: MUL W → 符号付き除算。64bit に昇格させない。
    for var in ('iVar14', 'iVar8'):
        for divisor in (500, 100):
            once(f'({var} * param_19) / {divisor}',
                 f'int32_t(uint32_t({var})*uint32_t(param_19)) / {divisor}')
    once('const int add=(iVar15*iVar14)/100;',
         'const int add=int32_t(uint32_t(iVar15)*uint32_t(iVar14))/100;')
    # 00afd92c / 007113f8: 通常の撃破本能玉と異なり、1008 は第1形態でも有効。
    once('iVar7 = actorForm(ctx.clock,0,param_2);\n    if (1 < iVar7) {',
         'iVar7 = actorForm(ctx.clock,0,param_2);\n'
         '    const bool rogueKill = ctx.rogueBonus(0,param_2,1008)!=0;\n'
         '    if (1 < iVar7 || rogueKill) {')
    once('uVar10 = actorKillOrb(ctx.clock,param_2);',
         'uVar10 = rogueKill || actorKillOrb(ctx.clock,param_2);')
    once('DefeatOrb,uVar19,iVar14 + 100,100)',
         'DefeatOrb,uVar19,iVar14 + 100 + ctx.rogueBonus(0,param_3,1008),100)')
    # 00711d84 / 00711ed4: 別乗算ではなく既存の分子に加える。
    once('Strong,uVar19,iVar14 + iVar15 + 0x5dc,1000)',
         'Strong,uVar19,iVar14 + iVar15 + 0x5dc + 10*ctx.rogueBonus(0,param_3,1001),1000)')
    once('Massive,uVar19,iVar14 + iVar15 + 900,300)',
         'Massive,uVar19,iVar14 + iVar15 + 900 + 3*ctx.rogueBonus(0,param_3,1002),300)')
    # 00714ec0 / 00715040: 被弾時はコンボの後で、玉と同じ段階で減算。
    for reason, divisor, skill in (('Strong', 3000, 1001), ('Resistant', 6000, 1003)):
        anchor = f'{reason},uVar13,0x5dc-iVar8,{divisor});'
        start = source.index(anchor)
        key = 'TraitOrb,uVar13,100-iVar9,100)'
        index = source.index(key, start, start+280)
        source = (source[:index] + f'TraitOrb,uVar13,100-iVar9-ctx.rogueBonus(0,param_4,{skill}),100)'
                  + source[index+len(key):])
    # 00712dd0 / 007131fc / 00713828 / 0071a828: 妨害抽選を増やさず効果量に合算。
    for combo, skill in ((0x13, 1006), (0x12, 1005), (0x14, 1007)):
        expr = f'iVar17 = n_0088f9e4(ctx,param_1 + 0x448e70,{combo:#x},uVar14)'
        once(expr + ';', expr + f' + ctx.rogueBonus(param_2,param_3,{skill});')
    expr = 'iVar15 = n_0088f9e4(ctx,param_1 + 0x448e70,0x11,0xffffffff)'
    once(expr + ';', expr + ' + ctx.rogueBonus(0,0,1004);')
    return source
