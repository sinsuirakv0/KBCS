.text
.p2align 6
.globl fixture_alloc
fixture_alloc:
    ldr x9, 1f
    ldr x10, [x9]
    add x0, x0, #15
    and x0, x0, #-16
    add x11, x10, x0
    str x11, [x9]
    mov x0, x10
    ret
    .p2align 3
1:  .quad 0x20000000
.p2align 6
fixture_free:
    ret
.p2align 6
fixture_copy:
    sub x4, x0, x1
    cbz x4, 5f
    cmp x4, x2
    b.lo 9f
    mov x3, x0
    cmp x2, #16
    b.lo 3f
2:  ldp x4, x5, [x1], #16
    stp x4, x5, [x3], #16
    sub x2, x2, #16
    cmp x2, #16
    b.hs 2b
3:  cbz x2, 5f
4:  ldrb w4, [x1], #1
    strb w4, [x3], #1
    subs x2, x2, #1
    b.ne 4b
5:  ret
9:  add x1, x1, x2
    add x3, x0, x2
10: ldrb w4, [x1, #-1]!
    strb w4, [x3, #-1]!
    subs x2, x2, #1
    b.ne 10b
    ret
.p2align 6
fixture_find:
    cbz x2, 7f
6:  ldr w3, [x0]
    cmp w3, w1
    b.eq 8f
    add x0, x0, #4
    subs x2, x2, #1
    b.ne 6b
7:  mov x0, xzr
8:  ret
.p2align 6
fixture_fail:
    brk #1
