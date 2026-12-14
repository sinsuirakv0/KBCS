"""JP15.7.2の生成結果に、JP16.1.0で確認した妨害効果アップの差分を適用。"""


def interference_source(output):
    # 0071632c: 元の抽選を増やさず、同じ段の範囲内にある全対象へ結果を渡す。
    roll = """    iVar2 = n_0044a8d8(ctx,100);
    iVar3 = n_00a99468(ctx,param_2,param_3);"""
    boosted = """    iVar3 = ctx.slowChance(param_2,param_3,n_00a99468(ctx,param_2,param_3));
    iVar2 = n_0044a8d8(ctx,100);"""
    # 005f5380: 状態3の更新後、他の時計を進める前に状態6を更新する。
    anchor = """          n_006e3f80(ctx,param_1,lVar7,uVar8 & 0xffffffff,3);
        }
      }"""
    badge = """
      if (auto *boost = ctx.boost(lVar7,uVar8 & 0xffffffff)) {
        if (boost->active(actorAt(ctx.actors,lVar7,uVar8 & 0xffffffff))) {
          boost->clock = int32_t(uint32_t(boost->clock) + 1U);
          n_006dde48(ctx,param_1,lVar7,uVar8 & 0xffffffff,6);
        } else {
          n_006e3f80(ctx,param_1,lVar7,uVar8 & 0xffffffff,6);
        }
      }"""
    if output.count(roll) != 1 or output.count(anchor) != 1:
        raise ValueError('妨害効果アップの適用位置が不明です')
    return output.replace(roll, boosted).replace(anchor, anchor + badge)
