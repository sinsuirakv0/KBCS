"""命中が実行した係数と結果を、キャラ詳細用の観測へ渡す。"""
import re


def damage_formulas(text):
    def replace(section, before, after, count=1):
        pattern = r'\s+'.join(re.escape(part) for part in before.split())
        section, actual = re.subn(pattern, lambda _: after, section, count=count)
        assert actual == count, before
        return section

    def scale(section, variable, rate, divisor, effect):
        return replace(section, f'{variable} = (int64_t)({variable} * (int64_t)({rate})) / {divisor};',
                       f'{variable} = ctx.damageScale({effect},{variable},{rate},{divisor});')

    start = text.rindex('\nuint32_t\nn_006e4aec(')
    middle = text.index('\nuint32_t\nn_006e79bc(', start)
    end = text.index('\nvoid n_006e9c88(', middle)
    outgoing, incoming = text[start:middle], text[middle:end]
    outgoing = replace(outgoing, 'uVar19 = (uint64_t)((iVar14 * param_19) / 500);',
                       'uVar19 = (uint64_t)((iVar14 * param_19) / 500);\n      ctx.damageStep(SecondaryRate,Scale,param_19,500,uVar19);')
    outgoing = replace(outgoing, 'iVar14 = (iVar14 * param_19) / 100; uVar19 = (uint64_t)iVar14;',
                       'iVar14 = (iVar14 * param_19) / 100;\n      uVar19 = (uint64_t)iVar14;\n      if(param_19!=100)ctx.damageStep(SecondaryRate,Scale,param_19,100,uVar19);')
    outgoing = replace(outgoing, 'uVar19 = ((int64_t)iVar14 * (int64_t)iVar15) / 100;',
                       'uVar19 = ((int64_t)iVar14 * (int64_t)iVar15) / 100;\n        ctx.damageStep(SecondaryRate,Scale,iVar15,100,uVar19);')
    outgoing = replace(outgoing, 'uVar19 = uVar19 << 1;',
                       'uVar19 = uVar19 << 1;\n      ctx.damageStep(Critical,Scale,2,1,uVar19);')
    for rate, effect in [('iVar14 + iVar15 + 100', 'Strengthen'), ('iVar14 + 100', 'DefeatOrb'),
                         ('iVar14 + 100', 'Savage'), ('iVar14 + 0x5dc', 'Extreme')]:
        outgoing = scale(outgoing, 'uVar19', rate, 300 if effect == 'Extreme' else 100, effect)
    outgoing = replace(outgoing, 'uVar19 = (int64_t)(uVar19 * (int64_t)iVar14) / 100;',
                       'uVar19 = ctx.damageScale(Weaken,uVar19,iVar14,100);')
    outgoing = replace(outgoing, 'uVar29 = uVar19; } LAB_006e4ff0:',
                       'uVar29 = uVar19;\n      }else ctx.damageStep(Castle,Scale,4,1,uVar29);\nLAB_006e4ff0:')
    outgoing = replace(outgoing, 'uVar29 = uVar29 + (int64_t)((iVar15 * iVar14) / 100);',
                       'const int add=(iVar15*iVar14)/100;\n        uVar29+=add;ctx.damageStep(AttackOrb,AddProduct,iVar14,100,uVar29,iVar15);')
    outgoing = replace(outgoing, 'if (param_2 == 3) { uVar19 = n_00a9b9d0(ctx,1,param_4);',
                       'if(local_198!=uVar29)ctx.damageStep(Metal,Set,local_198,1,local_198);\n      if (param_2 == 3) {\n        uVar19 = n_00a9b9d0(ctx,1,param_4);')
    outgoing = replace(outgoing, 'local_198 = 0;', 'local_198 = 0;ctx.damageStep(Nullify,Set,0,1,0);')
    for rate, denominator, effect in [('iVar14 + iVar15 + 0x5dc', 1000, 'Strong'),
                                      ('iVar14 + iVar15 + 900', 300, 'Massive')]:
        pattern = rf'uVar19\s*=\s*\(\(\(int64_t\)\(uVar19 \* \(int64_t\)\({re.escape(rate)}\)\) / {denominator}\)\s*\*\s*\(int64_t\)\(iVar16 \+ 100\)\)\s*/ 100;'
        outgoing, count = re.subn(pattern, f'uVar19 = ctx.damageScale({effect},uVar19,{rate},{denominator});\n            uVar19 = ctx.damageScale(TraitCombo,uVar19,iVar16+100,100);', outgoing)
        assert count == 1, effect
    for effect in ('Witch', 'Eva'):
        outgoing = replace(outgoing, 'uVar19 = (int64_t)(uVar19 * (int64_t)(iVar14 + 100) * 5) / 100;',
                           f'uVar19 = ctx.damageScale({effect},uVar19,(int64_t(iVar14)+100)*5,100);')
    for effect, divisor in [('Colossus', 100), ('Behemoth', 1000), ('Sage', 1000)]:
        outgoing = replace(outgoing, f'uVar19 = (int64_t)(uVar19 * (int64_t)iVar14) / {divisor};',
                           f'uVar19 = ctx.damageScale({effect},uVar19,iVar14,{divisor});')
    outgoing = replace(outgoing, 'uVar19 = (int64_t)(uVar19 * uVar17) / 1000;',
                       'uVar19 = ctx.damageScale(Villain,uVar19,uVar17,1000);')

    incoming = replace(incoming, 'uVar13 = uVar13 << 1;',
                       'uVar13 = uVar13 << 1;\n    ctx.damageStep(Critical,Scale,2,1,uVar13);')
    incoming = scale(incoming, 'uVar13', 'iVar8 + 100', 100, 'Strengthen')
    incoming = replace(incoming, 'uVar13 = (int64_t)(uVar13 * (int64_t)iVar8) / 100;',
                       'uVar13 = ctx.damageScale(Weaken,uVar13,iVar8,100);')
    incoming = scale(incoming, 'uVar13', 'iVar8 + 100', 100, 'Savage')
    incoming = scale(incoming, 'uVar14', '100 - iVar8', 100, 'Resistance')
    incoming = scale(incoming, 'uVar14', '100 - iVar7', 100, 'DefenseOrb')
    incoming = replace(incoming, 'uVar14 = (int64_t)(uVar14 * (int64_t)(10000 - iVar8)) / 10000;',
                       'uVar14 = ctx.damageScale(Foundation,uVar14,10000-iVar8,10000);', 11)
    incoming = scale(incoming, 'uVar14', '10000 - iVar7', 10000, 'Foundation')
    incoming = scale(incoming, 'uVar14', '10000 - iVar7', 10000, 'Decoration')
    incoming = replace(incoming, 'uVar13 = 1;', 'uVar13 = 1;ctx.damageStep(Metal,Set,1,1,1);')
    incoming = replace(incoming, 'iVar7 = n_0044abe4(ctx,(iVar8 * iVar7) / 100,1);',
                       'auto *poison=ctx.hits->poison;\n        if(poison)poison->base=iVar7;\n        const int poison_raw=(iVar8*iVar7)/100;\n        detailStep(poison,Poison,Scale,iVar8,100,poison_raw);\n        iVar7 = n_0044abe4(ctx,poison_raw,1);\n        if(poison_raw<1)detailStep(poison,Clamp,Minimum,1,1,iVar7);')
    incoming = replace(incoming, 'iVar7 = n_0044abe4(ctx,((int64_t)(100 - iVar8) * (int64_t)iVar7) / 100,1);',
                       'const auto reduced=((int64_t)(100-iVar8)*iVar7)/100;\n        detailStep(poison,PoisonResist,Scale,100-iVar8,100,reduced);\n        iVar7 = n_0044abe4(ctx,reduced,1);\n        if(reduced<1)detailStep(poison,Clamp,Minimum,1,1,iVar7);')
    incoming = replace(incoming, 'lVar17 = ((int64_t)iVar7 * (int64_t)(10000 - iVar8)) / 10000;',
                       'lVar17 = ((int64_t)iVar7 * (int64_t)(10000 - iVar8)) / 10000;\n          detailStep(poison,PoisonDecoration,Scale,10000-iVar8,10000,lVar17);')
    incoming = replace(incoming, 'uVar13 = lVar17 + uVar13;',
                       'uVar13 = lVar17 + uVar13;ctx.damageStep(Poison,Add,lVar17,1,uVar13);')
    incoming = replace(incoming, 'uVar13 = 0; ctx.u64(',
                       'uVar13 = 0;ctx.damageStep(Nullify,Set,0,1,0);\n        ctx.u64(')
    for divisor, effect in [(10, 'Witch'), (5, 'Eva')]:
        incoming = replace(incoming, f'uVar13 = (((int64_t)uVar13 / {divisor}) * (int64_t)(((iVar8 >> 5) - (iVar8 >> 0x1f)) + 5)) / 5;',
                           f'uVar13 = ctx.damageScale({effect},uVar13,1,{divisor});\n              uVar13 = ctx.damageScale(TraitCombo,uVar13,((iVar8>>5)-(iVar8>>0x1f))+5,5);')
    for effect, divisor in [('Colossus', 100), ('Behemoth', 1000), ('Sage', 1000)]:
        incoming = replace(incoming, f'uVar13 = (int64_t)(uVar13 * (int64_t)iVar8) / {divisor};',
                           f'uVar13 = ctx.damageScale({effect},uVar13,iVar8,{divisor});')
    incoming = replace(incoming, 'uVar13 = lVar17 / (int64_t)(uint64_t)uVar12;',
                       'uVar13 = lVar17 / (int64_t)(uint64_t)uVar12;\n                ctx.damageStep(Villain,Scale,1000,uVar12,uVar13);')
    for divisor, effect in [(3000, 'Strong'), (6000, 'Resistant')]:
        incoming = replace(incoming, f'uVar13 = (((((int64_t)(uVar13 * (int64_t)(0x5dc - iVar8)) / {divisor}) * (int64_t)(100 - iVar10) ) / 100) * (int64_t)(100 - iVar9)) / 100;',
                           f'uVar13 = ctx.damageScale({effect},uVar13,0x5dc-iVar8,{divisor});\n                  uVar13 = ctx.damageScale(TraitCombo,uVar13,100-iVar10,100);\n                  uVar13 = ctx.damageScale(TraitOrb,uVar13,100-iVar9,100);')
    incoming = scale(incoming, 'uVar13', '0x834 - iVar8', '0x3138', 'SuperResistant')
    # 属性別の実質体力には確率無効を含めず、同じ軽減分岐へ進む。
    incoming = replace(incoming, 'if (iVar8 < iVar9) { uVar5 = n_00a9e43c',
                       'if (!ctx.hits->attribute_estimate && iVar8 < iVar9) {\n                uVar5 = n_00a9e43c')
    incoming = replace(incoming, 'if (iVar8 < iVar9) { uVar5 = n_006e60f0',
                       'if (!ctx.hits->attribute_estimate && iVar8 < iVar9) {\n              uVar5 = n_006e60f0')
    incoming = replace(incoming, 'if (iVar9 <= iVar8) goto LAB_006e7f1c;',
                       'if (ctx.hits->attribute_estimate || iVar9 <= iVar8) goto LAB_006e7f1c;')
    return text[:start] + outgoing + incoming + text[end:]
