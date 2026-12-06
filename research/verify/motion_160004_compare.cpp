#include <algorithm>
#include <cstdint>
#include <cstring>
#include "kbcs_core.h"

namespace {
int32_t value(const uint8_t *bytes, int offset) {
    int32_t result;
    std::memcpy(&result, bytes + offset, sizeof(result));
    return result;
}
}

extern "C" int32_t kbcs_verify_native_trace(
    const uint8_t *states,const int32_t *order,int32_t count,int32_t cut_count,
    int32_t opacity_unit,const int32_t anchor[2],const int32_t *trace,
    const KbcsPosePacket *packets,int32_t written,int32_t *matches) {
    int32_t result = 0;
    for (int i = 0; i < count; i++) {
        const uint8_t *part = states + i*0xb0;
        const int32_t fields[] = {value(part,0x1c)+value(part,0x20),
            value(part,0x60), value(part,0x6c), value(part,0x80)};
        if (std::memcmp(trace+i*10, fields, sizeof(fields))) result |= 1;
        if (std::memcmp(trace+i*10+4, part+4, 24)) result |= 2;
    }
    int blend = 0, drawn = 0;
    for (int i = 0; i < count; i++) {
        int index=order[i];
        if (index < 0 || index >= count) return 7;
        const auto *part = states + index*0xb0;
        const int group = value(part,0x24)+value(part,0x28);
        const int cut = value(part,0x2c)+value(part,0x30);
        if (group < 0 || cut < 0 || cut >= cut_count) continue;
        const int candidate = value(part,0x8c);
        if (candidate >= 0 && candidate < 4) blend=candidate;
        const int alpha = value(part,0x80)*255/opacity_unit;
        if (!alpha) continue;
        if (drawn < written) {
            const auto &p=packets[drawn];
            if (p.part!=index || p.cut!=cut || p.blend!=blend ||
                p.opacity!=double(std::clamp(alpha,0,255))/255.0) result|=4;
            for (int k=0; k<8; ++k)
                if (p.points[k]!=value(part,0x90+4*k)-anchor[k%2]) result|=4;
        }
        drawn++;
    }
    *matches=drawn;
    return result | (drawn!=written ? 4 : 0);
}
