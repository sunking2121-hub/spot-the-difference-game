// 大家來找碴 (Schau mal!) 卡牌向量圖庫與資料
// 每張卡牌實際尺寸：寬 6.4 cm (64mm) × 高 9.0 cm (90mm)，SVG viewBox="0 0 640 900"

const CARDS_DATA = [
  {
    id: 1,
    name: "變色龍",
    diffHint: "棕色變色龍 ↔ 綠色變色龍",
    category: "原版照片還原",
    renderSVG: (side) => {
      const isA = side === 'A';
      const bodyColor = isA ? "#C86D18" : "#76B81B";
      const bodyDark = isA ? "#9E500B" : "#558C0E";
      const spotColor = isA ? "#9B4B0A" : "#437708";
      const eyeLidColor = isA ? "#B35E12" : "#68A415";
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 樹枝與樹葉 -->
        <g stroke-linecap="round" stroke-linejoin="round">
          <!-- 主樹枝 -->
          <path d="M 110 85 L 155 155 L 595 735 L 595 825 L 130 175 Z" fill="#6F471D" />
          <!-- 分枝 1 (左上) -->
          <path d="M 140 130 Q 105 110 75 95" stroke="#6F471D" stroke-width="14" fill="none"/>
          <path d="M 145 125 L 175 68" stroke="#6F471D" stroke-width="12" fill="none"/>
          <!-- 分枝 2 (左中) -->
          <path d="M 210 260 Q 130 230 70 265" stroke="#6F471D" stroke-width="13" fill="none"/>
          <path d="M 175 248 Q 135 275 110 300" stroke="#6F471D" stroke-width="10" fill="none"/>
          <!-- 分枝 3 (左下) -->
          <path d="M 335 425 Q 230 415 160 470" stroke="#6F471D" stroke-width="14" fill="none"/>
          <path d="M 255 432 Q 225 475 210 510" stroke="#6F471D" stroke-width="10" fill="none"/>
          <path d="M 295 428 Q 290 480 280 515" stroke="#6F471D" stroke-width="10" fill="none"/>

          <!-- 7片深綠樹葉 -->
          <!-- 頂部葉 -->
          <path d="M 175 68 C 195 30, 255 30, 275 62 C 245 92, 195 88, 175 68 Z" fill="#17692B"/>
          <!-- 左1葉 -->
          <path d="M 70 265 C 25 270, 15 325, 30 355 C 75 345, 90 295, 70 265 Z" fill="#17692B"/>
          <!-- 左2葉 -->
          <path d="M 122 292 C 95 325, 110 380, 145 402 C 168 365, 152 315, 122 292 Z" fill="#17692B"/>
          <!-- 左下1葉 (平) -->
          <path d="M 175 462 C 125 455, 85 480, 75 510 C 120 520, 165 495, 175 462 Z" fill="#17692B"/>
          <!-- 左下2葉 -->
          <path d="M 215 492 C 170 515, 155 570, 168 612 C 215 588, 230 535, 215 492 Z" fill="#17692B"/>
          <!-- 左下3葉 -->
          <path d="M 282 508 C 245 538, 240 592, 260 630 C 300 605, 305 545, 282 508 Z" fill="#17692B"/>
        </g>

        <!-- 變色龍後腿與前腿(內側) -->
        <path d="M 225 245 Q 175 245 145 275" stroke="${bodyDark}" stroke-width="22" stroke-linecap="round" fill="none"/>
        <path d="M 145 275 L 122 268 M 145 275 L 130 295" stroke="${bodyDark}" stroke-width="10" stroke-linecap="round"/>

        <!-- 變色龍身體與捲尾巴 -->
        <path d="M 215 190
                 C 330 165, 455 265, 485 425
                 C 510 545, 535 645, 475 710
                 C 425 760, 325 750, 308 675
                 C 295 620, 355 565, 350 540
                 C 355 585, 338 625, 355 660
                 C 372 695, 425 695, 442 652
                 C 458 612, 435 510, 385 435
                 C 335 360, 275 305, 215 240 Z"
              fill="${bodyColor}" />

        <!-- 變色龍頭部 -->
        <path d="M 225 192
                 C 225 135, 175 118, 128 135
                 C 90 155, 45 200, 48 238
                 C 55 260, 95 258, 130 270
                 C 175 282, 220 265, 232 232 Z"
              fill="${bodyColor}" />

        <!-- 嘴巴微笑線 -->
        <path d="M 50 232 Q 115 245 152 230 Q 165 225 170 235" stroke="${bodyDark}" stroke-width="5" fill="none" stroke-linecap="round"/>

        <!-- 酷酷半瞇眼睛 -->
        <g transform="translate(118, 185) rotate(-14)">
          <circle cx="0" cy="0" r="28" fill="${eyeLidColor}" stroke="${bodyDark}" stroke-width="3"/>
          <path d="M -26 -4 L 26 -4 L 26 10 L -26 10 Z" fill="#FDE047"/>
          <rect x="-12" y="-4" width="13" height="14" fill="#1F2937"/>
          <path d="M -27 -4 Q 0 -28 27 -4 Z" fill="${bodyDark}"/>
          <path d="M -27 10 Q 0 28 27 10 Z" fill="${eyeLidColor}"/>
        </g>

        <!-- 背部斑點 -->
        <ellipse cx="290" cy="240" rx="14" ry="8" transform="rotate(25 290 240)" fill="${spotColor}"/>
        <ellipse cx="340" cy="245" rx="15" ry="8" transform="rotate(30 340 245)" fill="${spotColor}"/>
        <ellipse cx="348" cy="278" rx="14" ry="8" transform="rotate(35 348 278)" fill="${spotColor}"/>
        <ellipse cx="385" cy="285" rx="16" ry="8" transform="rotate(42 385 285)" fill="${spotColor}"/>
        <ellipse cx="390" cy="322" rx="14" ry="8" transform="rotate(48 390 322)" fill="${spotColor}"/>
        <ellipse cx="422" cy="340" rx="16" ry="8" transform="rotate(55 422 340)" fill="${spotColor}"/>
        <ellipse cx="418" cy="378" rx="14" ry="7" transform="rotate(60 418 378)" fill="${spotColor}"/>
        <ellipse cx="445" cy="402" rx="15" ry="8" transform="rotate(65 445 402)" fill="${spotColor}"/>

        <!-- 前腿與後腿 (抓樹枝) -->
        <path d="M 235 235 Q 275 245 255 305 Q 210 305 182 315" stroke="${bodyColor}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M 182 315 L 155 305 M 182 315 L 162 332 M 182 315 L 185 342" stroke="${bodyColor}" stroke-width="12" stroke-linecap="round"/>

        <path d="M 380 390 Q 430 415 395 480 Q 340 455 290 462" stroke="${bodyColor}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M 290 462 L 260 455 M 290 462 L 265 480 M 290 462 L 292 492" stroke="${bodyColor}" stroke-width="13" stroke-linecap="round"/>
      </svg>`;
    }
  },
  {
    id: 2,
    name: "破殼小雞",
    diffHint: "蛋殼戴在頭上 ↔ 蛋殼掉在右下角",
    category: "原版照片還原",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 柔和陰影 -->
        <ellipse cx="325" cy="618" rx="145" ry="20" fill="#F1F5F9"/>

        <!-- 小雞身體與雙翅 -->
        <g>
          <!-- 頭頂呆毛 (當蛋殼掉下時完全露出) -->
          <path d="M 295 190 C 265 130, 315 110, 330 165 C 345 125, 375 145, 350 188 Z" fill="#FACC15"/>
          <path d="M 285 202 C 250 175, 255 150, 295 178 Z" fill="#FACC15"/>

          <!-- 小雞圓頭與身體 -->
          <circle cx="330" cy="270" r="95" fill="#FACC15"/>
          <ellipse cx="325" cy="410" rx="125" ry="110" fill="#FACC15"/>

          <!-- 左翅膀 -->
          <path d="M 215 355
                   C 155 315, 110 260, 95 295
                   C 75 335, 102 365, 92 390
                   C 82 415, 115 430, 108 450
                   C 100 475, 165 480, 225 450 Z" fill="#FACC15"/>

          <!-- 右翅膀 -->
          <path d="M 435 355
                   C 495 315, 545 260, 560 295
                   C 580 335, 552 365, 562 390
                   C 572 415, 540 430, 547 450
                   C 555 475, 490 480, 430 450 Z" fill="#FACC15"/>

          <!-- 眼睛 -->
          <circle cx="310" cy="242" r="10" fill="#1E293B"/>
          <circle cx="307" cy="239" r="3.5" fill="#FFFFFF"/>
          <circle cx="362" cy="228" r="10" fill="#1E293B"/>
          <circle cx="359" cy="225" r="3.5" fill="#FFFFFF"/>

          <!-- 橘紅色嘴巴 -->
          <path d="M 345 260 C 375 245, 412 242, 422 248 C 415 275, 398 288, 382 292 C 402 296, 415 295, 422 302 C 405 328, 362 332, 345 305 C 335 290, 335 272, 345 260 Z" fill="#EA580C"/>
          <path d="M 352 280 C 375 272, 398 275, 410 255 C 402 280, 385 290, 360 292 Z" fill="#9A3412" opacity="0.45"/>
        </g>

        <!-- 下半部白色蛋殼 -->
        <path d="M 192 465
                 L 225 432 L 268 482 L 315 435 L 362 492 L 405 438 L 462 488
                 C 468 565, 405 620, 325 620
                 C 245 620, 185 565, 192 465 Z"
              fill="#F1F8FD" stroke="#CBD5E1" stroke-width="4" stroke-linejoin="round"/>

        <!-- 左下角小綠草 -->
        <path d="M 225 615 C 222 575, 205 550, 192 542 C 212 555, 228 575, 232 595 C 235 555, 230 520, 222 495 C 245 525, 255 562, 255 590 C 262 572, 272 560, 280 555 C 272 575, 270 598, 275 618 Z"
              fill="#65A30D"/>

        ${isA ? `
        <!-- A面：上半部蛋殼戴在頭上 -->
        <path d="M 218 272
                 C 205 170, 255 95, 325 95
                 C 392 95, 442 155, 448 212
                 L 415 200 L 382 225 L 355 190 L 315 232 L 265 208 L 218 272 Z"
              fill="#F1F8FD" stroke="#CBD5E1" stroke-width="4" stroke-linejoin="round"/>
        ` : `
        <!-- B面：上半部蛋殼掉在右下角 -->
        <path d="M 480 455
                 L 470 495 L 502 505 L 485 538 L 522 545 L 505 580 L 558 602
                 C 485 635, 412 605, 402 555
                 C 392 508, 428 470, 480 455 Z"
              fill="#F1F8FD" stroke="#CBD5E1" stroke-width="4" stroke-linejoin="round"/>
        `}
      </svg>`;
    }
  },
  {
    id: 3,
    name: "神祕寶箱",
    diffHint: "寶箱蓋子打開 ↔ 寶箱蓋子關上",
    category: "原版照片還原",
    renderSVG: (side) => {
      const isA = side === 'A';
      if (isA) {
        // A面：打開的寶箱
        return `
        <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
          <!-- 打開的上蓋 (斜向後掀) -->
          <g>
            <!-- 上蓋外頂面 -->
            <path d="M 48 532 C 25 495, 38 455, 78 442 L 245 362 C 272 350, 298 362, 315 390 L 392 358 C 415 352, 438 368, 448 395 L 335 535 L 92 618 C 52 605, 45 568, 72 538 Z"
                  fill="#9F2B2B"/>
            <!-- 上蓋內側暗部 -->
            <path d="M 92 618 L 335 535 L 448 395 L 205 478 Z" fill="#6E1A1A"/>
            <!-- 上蓋金色鎖頭 (在上方) -->
            <g transform="translate(298, 410) rotate(-32)">
              <ellipse cx="0" cy="0" rx="22" ry="38" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
              <circle cx="0" cy="-8" r="7" fill="#B45309"/>
              <path d="M -4 -4 L 4 -4 L 6 16 L -6 16 Z" fill="#B45309"/>
            </g>
          </g>

          <!-- 寶箱下半部箱體 -->
          <!-- 箱體內部深色空間 -->
          <path d="M 105 612 L 335 532 L 542 612 L 302 745 Z" fill="#5C1313"/>
          <path d="M 335 532 L 542 612 L 542 660 L 335 620 Z" fill="#821818"/>

          <!-- 左前側面 -->
          <path d="M 105 612 L 302 745 L 292 868 L 122 762 Z" fill="#881313"/>
          <!-- 右前側面 -->
          <path d="M 302 745 L 542 612 L 535 725 L 292 868 Z" fill="#A61B1B"/>

          <!-- 金黃色邊條 -->
          <path d="M 105 612 L 302 745 L 542 612 L 540 638 L 302 772 L 108 638 Z" fill="#FACC15"/>
        </svg>`;
      } else {
        // B面：關上的寶箱
        return `
        <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
          <!-- 關上的寶箱圓弧上蓋 -->
          <!-- 左側拱形面 -->
          <path d="M 65 568 C 52 535, 65 495, 102 488 C 110 440, 148 418, 195 425 C 242 432, 268 475, 268 518 C 302 528, 315 562, 298 602 L 65 568 Z"
                fill="#B85D63"/>
          <!-- 右側立體頂蓋 -->
          <path d="M 148 422 L 452 385 C 492 382, 518 410, 522 452 C 555 462, 568 492, 552 528 L 298 602 C 312 562, 298 528, 268 518 C 268 468, 232 425, 148 422 Z"
                fill="#A61F2B"/>

          <!-- 寶箱下半部箱體 -->
          <!-- 左側面 -->
          <path d="M 68 568 L 298 602 L 285 772 L 85 735 Z" fill="#C46E73"/>
          <!-- 右主正面 -->
          <path d="M 298 602 L 552 528 L 525 688 L 285 772 Z" fill="#8D1B22"/>

          <!-- 金黃色中腰飾條 -->
          <path d="M 66 558 L 298 592 L 554 516 L 550 540 L 298 620 L 70 582 Z" fill="#FDE047"/>

          <!-- 金色鎖頭 (扣在右主面中央) -->
          <g transform="translate(442, 565)">
            <ellipse cx="0" cy="0" rx="25" ry="42" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>
            <circle cx="0" cy="-6" r="8" fill="#B45309"/>
            <path d="M -5 -2 L 5 -2 L 7 18 L -7 18 Z" fill="#B45309"/>
          </g>
        </svg>`;
      }
    }
  },
  {
    id: 4,
    name: "馬戲團小丑",
    diffHint: "笑臉、帽球朝右 ↔ 哭臉、帽球朝左",
    category: "原版照片還原",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 黃色衣服肩膀 -->
        <path d="M 85 730 C 125 660, 515 660, 555 730 L 585 835 L 55 835 Z" fill="#FEF001"/>

        <!-- 綠色蓬鬆捲髮 -->
        <g fill="#65A30D">
          <circle cx="155" cy="495" r="42"/>
          <circle cx="135" cy="445" r="40"/>
          <circle cx="155" cy="395" r="42"/>
          <circle cx="195" cy="355" r="45"/>
          <circle cx="255" cy="335" r="48"/>
          <circle cx="385" cy="335" r="48"/>
          <circle cx="445" cy="355" r="45"/>
          <circle cx="485" cy="395" r="42"/>
          <circle cx="505" cy="445" r="40"/>
          <circle cx="485" cy="495" r="42"/>
          <circle cx="170" cy="545" r="38"/>
          <circle cx="470" cy="545" r="38"/>
        </g>

        <!-- 紅色小丑尖帽 -->
        ${isA ? `
          <!-- A面：帽尖與黃色絨球朝右 -->
          <path d="M 225 325 C 245 205, 325 115, 425 95 C 402 185, 412 260, 422 332 Q 325 305 225 325 Z" fill="#B91C1C"/>
          <!-- 帽子上的白色三葉草花紋 -->
          <g fill="#FFFFFF" transform="translate(362, 168) rotate(15)">
            <ellipse cx="0" cy="-10" rx="8" ry="12"/>
            <ellipse cx="-10" cy="5" rx="12" ry="8"/>
            <ellipse cx="10" cy="5" rx="12" ry="8"/>
          </g>
          <g fill="#FFFFFF" transform="translate(348, 240) rotate(-10)">
            <ellipse cx="0" cy="-10" rx="8" ry="12"/>
            <ellipse cx="-10" cy="5" rx="12" ry="8"/>
            <ellipse cx="10" cy="5" rx="12" ry="8"/>
          </g>
          <!-- 黃色絨球 -->
          <path d="M 435 55 L 448 40 L 462 55 L 480 48 L 478 68 L 495 78 L 480 92 L 485 110 L 465 108 L 452 122 L 438 108 L 418 112 L 422 92 L 408 78 L 425 65 Z" fill="#FEF001"/>
        ` : `
          <!-- B面：帽尖與黃色絨球朝左 -->
          <path d="M 225 325 C 232 230, 290 155, 365 85 C 415 160, 428 245, 422 332 Q 325 305 225 325 Z" fill="#B91C1C"/>
          <!-- 帽子上的白色三葉草花紋 -->
          <g fill="#FFFFFF" transform="translate(365, 165) rotate(15)">
            <ellipse cx="0" cy="-10" rx="8" ry="12"/>
            <ellipse cx="-10" cy="5" rx="12" ry="8"/>
            <ellipse cx="10" cy="5" rx="12" ry="8"/>
          </g>
          <g fill="#FFFFFF" transform="translate(352, 238) rotate(-10)">
            <ellipse cx="0" cy="-10" rx="8" ry="12"/>
            <ellipse cx="-10" cy="5" rx="12" ry="8"/>
            <ellipse cx="10" cy="5" rx="12" ry="8"/>
          </g>
          <!-- 黃色絨球 -->
          <path d="M 332 45 L 348 30 L 362 45 L 380 38 L 378 58 L 395 68 L 380 82 L 385 100 L 365 98 L 352 112 L 338 98 L 318 102 L 322 82 L 308 68 L 325 55 Z" fill="#FEF001"/>
        `}

        <!-- 帽子底部綠色捲髮劉海 -->
        <g fill="#65A30D">
          <circle cx="240" cy="335" r="35"/>
          <circle cx="295" cy="342" r="36"/>
          <circle cx="350" cy="342" r="36"/>
          <circle cx="402" cy="340" r="35"/>
        </g>

        <!-- 藍色波浪小丑領巾 -->
        <path d="M 215 620
                 C 130 605, 100 665, 168 685
                 C 198 692, 165 745, 152 775
                 C 140 808, 210 818, 235 765
                 C 258 718, 290 725, 295 782
                 C 300 835, 355 835, 360 782
                 C 365 725, 395 718, 415 765
                 C 438 815, 505 805, 492 765
                 C 480 732, 448 692, 478 685
                 C 545 668, 515 605, 430 620 Z"
              fill="#3B82F6" stroke="#2563EB" stroke-width="3"/>

        <!-- 小丑臉龐與耳朵 -->
        <ellipse cx="195" cy="408" rx="35" ry="26" transform="rotate(20 195 408)" fill="#FDBA74"/>
        <ellipse cx="445" cy="408" rx="35" ry="26" transform="rotate(-20 445 408)" fill="#FDBA74"/>
        <path d="M 215 395
                 C 215 340, 425 340, 425 395
                 C 475 450, 505 535, 475 612
                 C 448 675, 375 735, 325 735
                 C 275 735, 200 675, 172 612
                 C 142 535, 172 450, 215 395 Z"
              fill="#FDBA74"/>

        <!-- 眼睛與藍色眼妝 -->
        <path d="M 248 455 Q 262 422 280 438 Q 262 442 248 455 Z" fill="#1D4ED8"/>
        <path d="M 395 455 Q 380 422 362 438 Q 380 442 395 455 Z" fill="#1D4ED8"/>
        <ellipse cx="305" cy="425" rx="11" ry="16" fill="#111827"/>
        <circle cx="303" cy="420" r="4" fill="#FFFFFF"/>
        <ellipse cx="336" cy="425" rx="11" ry="16" fill="#111827"/>
        <circle cx="334" cy="420" r="4" fill="#FFFFFF"/>

        <!-- 橘色圓腮紅 -->
        <circle cx="222" cy="462" r="24" fill="#EA580C" opacity="0.85"/>
        <circle cx="422" cy="495" r="24" fill="#EA580C" opacity="0.85"/>

        <!-- 粉紅大圓鼻 -->
        <circle cx="325" cy="492" r="52" fill="#DB2777"/>
        <path d="M 295 468 Q 305 455 318 462 Q 302 478 298 502 Z" fill="#FFFFFF"/>

        ${isA ? `
        <!-- A面：開心大笑紅唇與白牙 -->
        <path d="M 192 535
                 C 180 480, 255 480, 275 535
                 C 305 568, 355 568, 392 548
                 C 435 520, 488 555, 455 620
                 C 412 695, 295 715, 222 635
                 C 188 598, 185 562, 192 535 Z"
              fill="#DC2626"/>
        <!-- 微笑弧線與口腔內部 -->
        <path d="M 225 548 C 260 635, 375 645, 430 582" stroke="#7F1D1D" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 252 595 C 292 668, 378 670, 412 608 C 365 628, 298 625, 252 595 Z" fill="#7F1D1D"/>
        <!-- 兩顆白牙 -->
        <path d="M 295 625 Q 308 648 325 632 L 328 622 Z" fill="#FFFFFF"/>
        <path d="M 328 632 Q 345 650 362 632 L 358 622 Z" fill="#FFFFFF"/>
        ` : `
        <!-- B面：難過下垂紅唇 -->
        <path d="M 205 612
                 C 192 555, 285 532, 345 535
                 C 415 538, 478 575, 455 632
                 C 435 675, 382 652, 328 648
                 C 272 645, 220 662, 205 612 Z"
              fill="#DC2626"/>
        <!-- 哭喪嘴角弧線 -->
        <path d="M 235 622 C 255 572, 395 572, 425 625" stroke="#7F1D1D" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M 230 608 L 242 632 M 430 610 L 418 635" stroke="#7F1D1D" stroke-width="4" stroke-linecap="round"/>
        `}
      </svg>`;
    }
  },
  {
    id: 5,
    name: "生日杯子蛋糕",
    diffHint: "三根蠟燭點燃 ↔ 中間蠟燭吹熄冒煙",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 底部柔和陰影 -->
        <ellipse cx="320" cy="755" rx="185" ry="26" fill="#F1F5F9"/>

        <!-- 蠟燭 (左、中、右) -->
        <!-- 左蠟燭 -->
        <g transform="translate(205, 235) rotate(-8)">
          <rect x="-16" y="0" width="32" height="145" rx="8" fill="#FDE047" stroke="#EAB308" stroke-width="4"/>
          <path d="M -16 30 L 16 45 M -16 70 L 16 85 M -16 110 L 16 125" stroke="#F59E0B" stroke-width="6"/>
          <line x1="0" y1="-15" x2="0" y2="0" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <circle cx="0" cy="-42" r="36" fill="#FEF08A" opacity="0.55"/>
          <path d="M 0 -75 C 22 -45, 20 -15, 0 -15 C -20 -15, -22 -45, 0 -75 Z" fill="#F97316"/>
          <path d="M 0 -58 C 12 -38, 10 -18, 0 -18 C -10 -18, -12 -38, 0 -58 Z" fill="#FEF08A"/>
        </g>

        <!-- 中蠟燭 (找碴變化處!) -->
        <g transform="translate(320, 200)">
          <rect x="-18" y="0" width="36" height="160" rx="8" fill="#FDE047" stroke="#EAB308" stroke-width="4"/>
          <path d="M -18 35 L 18 50 M -18 75 L 18 90 M -18 115 L 18 130" stroke="#F59E0B" stroke-width="6"/>
          <line x1="0" y1="-16" x2="0" y2="0" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          ${isA ? `
            <!-- A面：點燃 -->
            <circle cx="0" cy="-45" r="40" fill="#FEF08A" opacity="0.55"/>
            <path d="M 0 -82 C 25 -48, 22 -16, 0 -16 C -22 -16, -25 -48, 0 -82 Z" fill="#F97316"/>
            <path d="M 0 -62 C 13 -40, 11 -18, 0 -18 C -11 -18, -13 -40, 0 -62 Z" fill="#FEF08A"/>
          ` : `
            <!-- B面：吹熄冒出彎曲灰煙 -->
            <path d="M 0 -20 C -22 -45, 25 -68, -5 -95 C -28 -115, 18 -135, 0 -155" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" fill="none"/>
            <circle cx="-12" cy="-120" r="8" fill="#CBD5E1" opacity="0.7"/>
            <circle cx="10" cy="-148" r="11" fill="#CBD5E1" opacity="0.5"/>
          `}
        </g>

        <!-- 右蠟燭 -->
        <g transform="translate(435, 235) rotate(8)">
          <rect x="-16" y="0" width="32" height="145" rx="8" fill="#FDE047" stroke="#EAB308" stroke-width="4"/>
          <path d="M -16 30 L 16 45 M -16 70 L 16 85 M -16 110 L 16 125" stroke="#F59E0B" stroke-width="6"/>
          <line x1="0" y1="-15" x2="0" y2="0" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
          <circle cx="0" cy="-42" r="36" fill="#FEF08A" opacity="0.55"/>
          <path d="M 0 -75 C 22 -45, 20 -15, 0 -15 C -20 -15, -22 -45, 0 -75 Z" fill="#F97316"/>
          <path d="M 0 -58 C 12 -38, 10 -18, 0 -18 C -10 -18, -12 -38, 0 -58 Z" fill="#FEF08A"/>
        </g>

        <!-- 蛋糕杯下半部 (粉藍條紋杯) -->
        <path d="M 145 505 L 495 505 L 445 745 C 440 762, 200 762, 195 745 Z" fill="#93C5FD" stroke="#3B82F6" stroke-width="6" stroke-linejoin="round"/>
        <line x1="215" y1="510" x2="240" y2="752" stroke="#60A5FA" stroke-width="10" stroke-linecap="round"/>
        <line x1="285" y1="510" x2="295" y2="755" stroke="#60A5FA" stroke-width="10" stroke-linecap="round"/>
        <line x1="355" y1="510" x2="345" y2="755" stroke="#60A5FA" stroke-width="10" stroke-linecap="round"/>
        <line x1="425" y1="510" x2="400" y2="752" stroke="#60A5FA" stroke-width="10" stroke-linecap="round"/>

        <!-- 烤蛋糕體與蓬鬆草莓糖霜 -->
        <path d="M 135 480 C 135 350, 505 350, 505 480 Z" fill="#D97706"/>
        <path d="M 115 475
                 C 95 420, 155 375, 205 385
                 C 235 340, 405 340, 435 385
                 C 485 375, 545 420, 525 475
                 C 540 525, 485 555, 445 525
                 C 415 562, 355 558, 320 525
                 C 285 558, 225 562, 195 525
                 C 155 555, 100 525, 115 475 Z"
              fill="#F472B6" stroke="#DB2777" stroke-width="5"/>

        <!-- 彩色糖珠 -->
        <g stroke-width="10" stroke-linecap="round">
          <line x1="210" y1="435" x2="230" y2="425" stroke="#FEF08A"/>
          <line x1="310" y1="415" x2="332" y2="422" stroke="#38BDF8"/>
          <line x1="405" y1="435" x2="425" y2="420" stroke="#4ADE80"/>
          <line x1="265" y1="475" x2="285" y2="465" stroke="#FFFFFF"/>
          <line x1="365" y1="480" x2="385" y2="470" stroke="#FACC15"/>
          <line x1="175" y1="485" x2="195" y2="492" stroke="#38BDF8"/>
          <line x1="450" y1="485" x2="470" y2="475" stroke="#FEF08A"/>
        </g>
      </svg>`;
    }
  },
  {
    id: 6,
    name: "童話小木屋",
    diffHint: "煙囪冒煙、閣樓有小鳥 ↔ 沒冒煙、閣樓關窗",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 草地底座 -->
        <ellipse cx="320" cy="760" rx="235" ry="42" fill="#84CC16"/>

        ${isA ? `
        <!-- A面：煙囪冒出三朵白煙 -->
        <g fill="#E2E8F0" stroke="#CBD5E1" stroke-width="3">
          <circle cx="445" cy="185" r="22"/>
          <circle cx="465" cy="142" r="28"/>
          <circle cx="495" cy="95" r="35"/>
        </g>
        ` : ``}

        <!-- 煙囪 -->
        <rect x="415" y="215" width="56" height="120" fill="#B45309" stroke="#78350F" stroke-width="5"/>
        <rect x="405" y="205" width="76" height="24" rx="6" fill="#92400E" stroke="#78350F" stroke-width="4"/>

        <!-- 房子牆壁 -->
        <rect x="145" y="405" width="350" height="345" fill="#93C5FD" stroke="#2563EB" stroke-width="6"/>

        <!-- 紅色斜屋頂 -->
        <path d="M 95 425 L 320 195 L 545 425 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="8" stroke-linejoin="round"/>

        <!-- 閣樓圓窗 (找碴變化處) -->
        <circle cx="320" cy="335" r="46" fill="${isA ? '#1E293B' : '#FEF08A'}" stroke="#FFFFFF" stroke-width="10"/>
        ${isA ? `
          <!-- A面：圓窗打開，裡面有一隻黃色小鳥 -->
          <circle cx="320" cy="342" r="22" fill="#FACC15"/>
          <circle cx="313" cy="336" r="4" fill="#1E293B"/>
          <polygon points="325,338 342,343 325,348" fill="#EA580C"/>
        ` : `
          <!-- B面：圓窗關上，有十字窗框 -->
          <line x1="274" y1="335" x2="366" y2="335" stroke="#FFFFFF" stroke-width="8"/>
          <line x1="320" y1="289" x2="320" y2="381" stroke="#FFFFFF" stroke-width="8"/>
        `}

        <!-- 木門 -->
        <path d="M 205 750 L 205 555 C 205 510, 295 510, 295 555 L 295 750 Z" fill="#D97706" stroke="#78350F" stroke-width="6"/>
        <circle cx="275" cy="645" r="9" fill="#FEF08A" stroke="#78350F" stroke-width="3"/>

        <!-- 右側方窗與花台 -->
        <rect x="355" y="515" width="100" height="100" rx="8" fill="#FEF08A" stroke="#FFFFFF" stroke-width="8"/>
        <line x1="355" y1="565" x2="455" y2="565" stroke="#FFFFFF" stroke-width="7"/>
        <line x1="405" y1="515" x2="405" y2="615" stroke="#FFFFFF" stroke-width="7"/>
        <rect x="342" y="612" width="126" height="24" rx="6" fill="#B45309" stroke="#78350F" stroke-width="4"/>
        <!-- 小紅花 -->
        <circle cx="375" cy="596" r="12" fill="#F43F5E"/>
        <circle cx="405" cy="592" r="12" fill="#A855F7"/>
        <circle cx="435" cy="596" r="12" fill="#F43F5E"/>
      </svg>`;
    }
  },
  {
    id: 7,
    name: "陽光向日葵",
    diffHint: "花朵含苞待放 ↔ 花朵燦爛盛開",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 泥土草地與花盆 -->
        <ellipse cx="320" cy="790" rx="160" ry="22" fill="#F1F5F9"/>
        <path d="M 205 605 L 435 605 L 402 785 L 238 785 Z" fill="#EA580C" stroke="#9A3412" stroke-width="6" stroke-linejoin="round"/>
        <rect x="185" y="575" width="270" height="40" rx="12" fill="#F97316" stroke="#9A3412" stroke-width="6"/>

        <!-- 綠色花莖與葉子 -->
        <path d="M 320 575 Q 310 440 320 310" stroke="#16A34A" stroke-width="24" stroke-linecap="round" fill="none"/>
        <!-- 左葉 -->
        <path d="M 315 490 C 220 490, 155 430, 145 385 C 215 375, 285 415, 315 470 Z" fill="#22C55E" stroke="#15803D" stroke-width="5"/>
        <!-- 右葉 -->
        <path d="M 325 450 C 420 450, 485 390, 495 345 C 425 335, 355 375, 325 430 Z" fill="#22C55E" stroke="#15803D" stroke-width="5"/>

        ${isA ? `
        <!-- A面：含苞待放的花苞 -->
        <g transform="translate(320, 275)">
          <!-- 合攏的黃色花瓣苞 -->
          <path d="M 0 -155 C 75 -110, 95 -20, 0 35 C -95 -20, -75 -110, 0 -155 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="6"/>
          <path d="M 0 -140 C 35 -90, 40 -15, 0 35 C -40 -15, -35 -90, 0 -140 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="4"/>
          <!-- 綠色花萼包覆 -->
          <path d="M -70 5 C -85 -65, -25 -95, 0 -30 C 25 -95, 85 -65, 70 5 C 40 45, -40 45, -70 5 Z" fill="#16A34A" stroke="#15803D" stroke-width="5"/>
        </g>
        ` : `
        <!-- B面：燦爛盛開的向日葵 -->
        <g transform="translate(320, 265)">
          <!-- 12片放射盛開花瓣 -->
          ${Array.from({length: 12}, (_, i) => `
            <ellipse cx="0" cy="-125" rx="34" ry="70" transform="rotate(${i * 30})" fill="${i % 2 === 0 ? '#FACC15' : '#FDE047'}" stroke="#CA8A04" stroke-width="4"/>
          `).join('')}
          <!-- 花心與笑臉 -->
          <circle cx="0" cy="0" r="88" fill="#78350F" stroke="#451A03" stroke-width="6"/>
          <circle cx="-30" cy="-15" r="10" fill="#1E293B"/>
          <circle cx="-33" cy="-18" r="3.5" fill="#FFFFFF"/>
          <circle cx="30" cy="-15" r="10" fill="#1E293B"/>
          <circle cx="27" cy="-18" r="3.5" fill="#FFFFFF"/>
          <circle cx="-48" cy="10" r="12" fill="#F43F5E" opacity="0.6"/>
          <circle cx="48" cy="10" r="12" fill="#F43F5E" opacity="0.6"/>
          <path d="M -28 18 Q 0 45 28 18" stroke="#FEF08A" stroke-width="7" stroke-linecap="round" fill="none"/>
        </g>
        `}
      </svg>`;
    }
  },
  {
    id: 8,
    name: "太陽與白雲",
    diffHint: "太陽躲在白雲後面 ↔ 太陽高掛在白雲上方",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      const sunY = isA ? 430 : 255;
      const sunX = isA ? 245 : 320;
      const sunSVG = `
        <g transform="translate(${sunX}, ${sunY})">
          ${Array.from({length: 12}, (_, i) => `
            <path d="M -16 -125 L 0 -170 L 16 -125 Z" transform="rotate(${i * 30})" fill="#F97316"/>
          `).join('')}
          <circle cx="0" cy="0" r="112" fill="#FACC15" stroke="#F59E0B" stroke-width="7"/>
          <!-- 太陽笑臉 -->
          <circle cx="-36" cy="-15" r="11" fill="#1E293B"/>
          <circle cx="-39" cy="-19" r="3.5" fill="#FFFFFF"/>
          <circle cx="36" cy="-15" r="11" fill="#1E293B"/>
          <circle cx="33" cy="-19" r="3.5" fill="#FFFFFF"/>
          <circle cx="-58" cy="12" r="14" fill="#FB7185" opacity="0.65"/>
          <circle cx="58" cy="12" r="14" fill="#FB7185" opacity="0.65"/>
          <path d="M -32 22 Q 0 52 32 22" stroke="#9A3412" stroke-width="8" stroke-linecap="round" fill="none"/>
        </g>
      `;
      const cloudSVG = `
        <g transform="translate(0, ${isA ? 30 : 120})">
          <path d="M 135 585
                   C 72 585, 45 520, 95 480
                   C 85 415, 155 375, 215 405
                   C 255 340, 375 340, 415 405
                   C 480 380, 545 430, 525 490
                   C 575 525, 545 585, 485 585 Z"
                fill="#E0F2FE" stroke="#38BDF8" stroke-width="8" stroke-linejoin="round"/>
        </g>
      `;
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        ${sunSVG}
        ${cloudSVG}
      </svg>`;
    }
  },
  {
    id: 9,
    name: "可愛小狗狗",
    diffHint: "狗狗醒著搖尾巴 ↔ 狗狗閉眼趴著睡著了",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 綠色軟墊 -->
        <ellipse cx="320" cy="655" rx="245" ry="75" fill="#84CC16" stroke="#4D7C0F" stroke-width="7"/>
        <ellipse cx="320" cy="650" rx="205" ry="52" fill="#A3E635"/>

        <!-- 狗狗身體 -->
        <ellipse cx="355" cy="560" rx="135" ry="88" fill="#D97706" stroke="#92400E" stroke-width="6"/>
        <!-- 肚皮淺色斑 -->
        <ellipse cx="345" cy="595" rx="85" ry="42" fill="#FDE68A"/>

        <!-- 尾巴 (A面高高搖晃，B面垂下休息) -->
        ${isA ? `
          <path d="M 475 525 C 535 450, 565 395, 525 375 C 495 365, 475 435, 465 495" fill="#D97706" stroke="#92400E" stroke-width="6"/>
          <path d="M 545 355 Q 575 375 562 415 M 502 342 Q 475 365 485 402" stroke="#F59E0B" stroke-width="6" stroke-linecap="round" fill="none"/>
        ` : `
          <path d="M 480 575 C 545 585, 565 625, 530 642 C 495 652, 475 618, 465 595" fill="#D97706" stroke="#92400E" stroke-width="6"/>
        `}

        <!-- 後腿與前腳掌 -->
        <ellipse cx="445" cy="628" rx="45" ry="26" fill="#B45309" stroke="#92400E" stroke-width="5"/>
        <ellipse cx="215" cy="632" rx="42" ry="24" fill="#FDE68A" stroke="#92400E" stroke-width="5"/>
        <ellipse cx="305" cy="638" rx="42" ry="24" fill="#FDE68A" stroke="#92400E" stroke-width="5"/>

        <!-- 狗狗頭部 (A面抬頭精神奕奕，B面低頭閉眼睡覺) -->
        <g transform="translate(${isA ? '235, 435' : '235, 485'})">
          <!-- 左耳 -->
          <path d="M -85 -45 C -145 -25, -155 75, -105 95 C -65 105, -62 25, -75 -25 Z" fill="#78350F" stroke="#451A03" stroke-width="5"/>
          <!-- 右耳 -->
          <path d="M 85 -45 C 145 -25, 155 75, 105 95 C 65 105, 62 25, 75 -25 Z" fill="#78350F" stroke="#451A03" stroke-width="5"/>
          <!-- 圓臉 -->
          <circle cx="0" cy="0" r="102" fill="#D97706" stroke="#92400E" stroke-width="6"/>
          <!-- 嘴吻部 -->
          <ellipse cx="0" cy="35" rx="58" ry="42" fill="#FDE68A"/>
          <!-- 黑鼻子 -->
          <ellipse cx="0" cy="14" rx="24" ry="17" fill="#1E293B"/>
          <ellipse cx="-6" cy="10" rx="7" ry="4" fill="#FFFFFF"/>

          ${isA ? `
            <!-- A面：張大圓眼睛 + 吐出粉紅舌頭 -->
            <circle cx="-42" cy="-25" r="15" fill="#1E293B"/>
            <circle cx="-46" cy="-30" r="5" fill="#FFFFFF"/>
            <circle cx="42" cy="-25" r="15" fill="#1E293B"/>
            <circle cx="38" cy="-30" r="5" fill="#FFFFFF"/>
            <path d="M -18 52 C -18 92, 18 92, 18 52 Z" fill="#FB7185" stroke="#E11D48" stroke-width="4"/>
            <path d="M -28 42 Q 0 62 28 42" stroke="#78350F" stroke-width="6" stroke-linecap="round" fill="none"/>
          ` : `
            <!-- B面：閉眼睡覺 + Zzz -->
            <path d="M -62 -22 Q -42 -2 -22 -22" stroke="#451A03" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path d="M 22 -22 Q 42 -2 62 -22" stroke="#451A03" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path d="M -22 46 Q 0 56 22 46" stroke="#78350F" stroke-width="6" stroke-linecap="round" fill="none"/>
            <!-- 睡覺 Zzz -->
            <text x="95" y="-95" font-family="Arial, sans-serif" font-weight="900" font-size="52" fill="#3B82F6">Z</text>
            <text x="145" y="-145" font-family="Arial, sans-serif" font-weight="900" font-size="64" fill="#2563EB">Z</text>
            <text x="205" y="-205" font-family="Arial, sans-serif" font-weight="900" font-size="78" fill="#1D4ED8">Z</text>
          `}
        </g>
      </svg>`;
    }
  },
  {
    id: 10,
    name: "馬路紅綠燈",
    diffHint: "綠燈亮起（通行） ↔ 紅燈亮起（停止）",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      // A面：綠燈亮；B面：紅燈亮
      const redColor = isA ? "#451A1C" : "#EF4444";
      const redGlow = isA ? "none" : "#FCA5A5";
      const greenColor = isA ? "#22C55E" : "#133A23";
      const greenGlow = isA ? "#86EFAC" : "none";
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 燈柱與底座 -->
        <ellipse cx="320" cy="805" rx="145" ry="22" fill="#E2E8F0"/>
        <rect x="296" y="610" width="48" height="185" fill="#64748B" stroke="#334155" stroke-width="6"/>
        <path d="M 225 795 C 225 760, 415 760, 415 795 Z" fill="#475569" stroke="#334155" stroke-width="6"/>

        <!-- 紅綠燈外殼 -->
        <rect x="190" y="115" width="260" height="510" rx="55" fill="#334155" stroke="#1E293B" stroke-width="10"/>
        <rect x="208" y="133" width="224" height="474" rx="42" fill="#475569"/>

        <!-- 左右遮陽帽沿 -->
        <path d="M 250 185 C 280 140, 360 140, 390 185" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M 250 340 C 280 295, 360 295, 390 340" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M 250 495 C 280 450, 360 450, 390 495" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/>

        <!-- 1. 紅燈 (上) -->
        ${!isA ? `<circle cx="320" cy="215" r="82" fill="#FEE2E2" opacity="0.45"/>` : ``}
        <circle cx="320" cy="215" r="62" fill="${redColor}" stroke="#1E293B" stroke-width="8"/>
        ${!isA ? `<circle cx="300" cy="195" r="18" fill="${redGlow}"/>` : ``}

        <!-- 2. 黃燈 (中 - 暗) -->
        <circle cx="320" cy="370" r="62" fill="#423616" stroke="#1E293B" stroke-width="8"/>

        <!-- 3. 綠燈 (下) -->
        ${isA ? `<circle cx="320" cy="525" r="82" fill="#DCFCE7" opacity="0.45"/>` : ``}
        <circle cx="320" cy="525" r="62" fill="${greenColor}" stroke="#1E293B" stroke-width="8"/>
        ${isA ? `<circle cx="300" cy="505" r="18" fill="${greenGlow}"/>` : ``}
      </svg>`;
    }
  },
  {
    id: 11,
    name: "香菇與小螞蟻",
    diffHint: "小螞蟻在草地上 ↔ 小螞蟻爬到香菇頂上",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      const antSVG = (x, y, rot) => `
        <g transform="translate(${x}, ${y}) rotate(${rot})">
          <!-- 觸角 -->
          <path d="M -28 -8 Q -42 -28 -55 -22 M -24 -12 Q -32 -32 -45 -32" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- 六隻腳 -->
          <path d="M -5 10 L -15 30 M 5 12 L 5 32 M 22 10 L 32 30" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M -2 6 L -20 22 M 8 8 L 15 26 M 25 6 L 40 22" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <!-- 頭、胸、腹 -->
          <circle cx="-20" cy="0" r="15" fill="#1E293B"/>
          <circle cx="-25" cy="-4" r="3.5" fill="#FFFFFF"/>
          <ellipse cx="4" cy="4" rx="14" ry="11" fill="#334155"/>
          <ellipse cx="32" cy="2" rx="20" ry="15" fill="#1E293B"/>
        </g>
      `;
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 草地底座 -->
        <ellipse cx="320" cy="735" rx="235" ry="45" fill="#84CC16"/>
        <path d="M 140 735 L 125 685 L 155 715 L 165 675 L 185 725 Z" fill="#65A30D"/>
        <path d="M 465 735 L 480 680 L 495 720 L 515 685 L 520 735 Z" fill="#65A30D"/>

        <!-- 香菇柄 -->
        <path d="M 255 460 L 385 460 C 395 575, 420 675, 405 725 C 385 752, 255 752, 235 725 C 220 675, 245 575, 255 460 Z"
              fill="#FEF3C7" stroke="#D97706" stroke-width="6"/>

        <!-- 香菇紅底白點傘蓋 -->
        <path d="M 105 468
                 C 95 275, 215 195, 320 195
                 C 425 195, 545 275, 535 468
                 C 455 492, 185 492, 105 468 Z"
              fill="#EF4444" stroke="#B91C1C" stroke-width="7"/>

        <!-- 香菇白色圓點 -->
        <circle cx="215" cy="325" r="32" fill="#FFFFFF"/>
        <circle cx="335" cy="265" r="38" fill="#FFFFFF"/>
        <circle cx="435" cy="345" r="30" fill="#FFFFFF"/>
        <circle cx="285" cy="405" r="35" fill="#FFFFFF"/>
        <circle cx="165" cy="422" r="22" fill="#FFFFFF"/>
        <circle cx="465" cy="432" r="22" fill="#FFFFFF"/>

        <!-- 小螞蟻位置 (A面在下方草地，B面爬到香菇頂上) -->
        ${isA ? antSVG(225, 720, -5) : antSVG(320, 172, 5)}
      </svg>`;
    }
  },
  {
    id: 12,
    name: "戴帽小男孩",
    diffHint: "戴著藍色棒球帽 ↔ 沒戴帽子露出翹翹頭髮",
    category: "封面與說明書經典款",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 紅色上衣與領口 -->
        <path d="M 145 765 C 165 620, 475 620, 495 765 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="6"/>
        <path d="M 265 645 Q 320 695 375 645" fill="#FDBA74" stroke="#B91C1C" stroke-width="6"/>

        <!-- 耳朵與臉龐 -->
        <circle cx="155" cy="455" r="34" fill="#FDBA74" stroke="#EA580C" stroke-width="5"/>
        <circle cx="485" cy="455" r="34" fill="#FDBA74" stroke="#EA580C" stroke-width="5"/>
        <circle cx="320" cy="450" r="165" fill="#FDBA74" stroke="#EA580C" stroke-width="6"/>

        <!-- 棕色頭髮基底 -->
        <path d="M 155 415 C 150 285, 490 285, 485 415 C 445 355, 385 335, 320 345 C 255 335, 195 355, 155 415 Z" fill="#78350F"/>

        ${isA ? `
        <!-- A面：戴著帥氣藍色棒球帽 -->
        <path d="M 152 385 C 155 215, 485 215, 488 385 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="6"/>
        <circle cx="320" cy="222" r="14" fill="#1D4ED8"/>
        <!-- 帽沿朝左延伸 -->
        <path d="M 152 380 C 75 375, 55 425, 165 418 C 265 405, 395 395, 488 385 Z" fill="#2563EB" stroke="#1D4ED8" stroke-width="6"/>
        ` : `
        <!-- B面：沒有戴帽子，露出頭頂三撮翹翹呆毛 -->
        <path d="M 155 415 C 155 245, 485 245, 485 415 C 425 360, 215 360, 155 415 Z" fill="#78350F" stroke="#451A03" stroke-width="5"/>
        <path d="M 295 275 C 265 195, 315 170, 332 255 C 355 180, 405 205, 365 272 Z" fill="#78350F" stroke="#451A03" stroke-width="5"/>
        `}

        <!-- 眼睛、腮紅與笑容 -->
        <circle cx="255" cy="445" r="16" fill="#1E293B"/>
        <circle cx="250" cy="440" r="5" fill="#FFFFFF"/>
        <circle cx="385" cy="445" r="16" fill="#1E293B"/>
        <circle cx="380" cy="440" r="5" fill="#FFFFFF"/>
        <circle cx="215" cy="492" r="24" fill="#FB7185" opacity="0.55"/>
        <circle cx="425" cy="492" r="24" fill="#FB7185" opacity="0.55"/>
        <path d="M 315 465 Q 305 485 325 490" stroke="#C2410C" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M 265 530 Q 320 582 375 530" stroke="#9A3412" stroke-width="8" stroke-linecap="round" fill="none"/>
      </svg>`;
    }
  },
  {
    id: 13,
    name: "魚缸小金魚",
    diffHint: "金魚朝左游吐泡泡 ↔ 金魚朝右游沒泡泡",
    category: "加碼童趣圖案",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 圓形透明魚缸 -->
        <ellipse cx="320" cy="735" rx="180" ry="25" fill="#E2E8F0"/>
        <circle cx="320" cy="485" r="235" fill="#E0F2FE" stroke="#38BDF8" stroke-width="10"/>
        <!-- 水面波浪 -->
        <path d="M 118 365 Q 175 345 230 365 T 340 365 T 450 365 T 522 365" stroke="#7DD3FC" stroke-width="6" fill="none"/>
        <!-- 魚缸口 -->
        <ellipse cx="320" cy="245" rx="135" ry="26" fill="#BAE6FD" stroke="#0284C7" stroke-width="10"/>

        <!-- 底部彩色小石頭與水草 -->
        <path d="M 165 655 Q 320 625 475 655 C 435 705, 205 705, 165 655 Z" fill="#FDE047"/>
        <circle cx="245" cy="675" r="16" fill="#F97316"/>
        <circle cx="315" cy="682" r="18" fill="#A855F7"/>
        <circle cx="385" cy="672" r="15" fill="#3B82F6"/>
        <!-- 水草 -->
        <path d="M 215 665 Q 185 585 215 520 Q 235 475 205 430" stroke="#22C55E" stroke-width="18" stroke-linecap="round" fill="none"/>
        <path d="M 435 665 Q 465 595 430 535 Q 410 490 442 445" stroke="#16A34A" stroke-width="18" stroke-linecap="round" fill="none"/>

        <!-- 小金魚 (A面朝左游+泡泡，B面水平翻轉朝右游) -->
        <g transform="translate(320, 495) ${isA ? '' : 'scale(-1, 1)'}">
          <!-- 尾鰭 -->
          <path d="M 65 0 C 125 -65, 145 -45, 115 0 C 145 45, 125 65, 65 0 Z" fill="#EA580C" stroke="#C2410C" stroke-width="5"/>
          <!-- 背鰭與腹鰭 -->
          <path d="M -15 -48 C 10 -88, 45 -78, 35 -42 Z" fill="#EA580C"/>
          <path d="M 0 45 C 20 75, 45 68, 32 40 Z" fill="#EA580C"/>
          <!-- 魚身 -->
          <ellipse cx="0" cy="0" rx="78" ry="54" fill="#FB923C" stroke="#C2410C" stroke-width="6"/>
          <!-- 眼睛與微笑 -->
          <circle cx="-42" cy="-12" r="11" fill="#1E293B"/>
          <circle cx="-45" cy="-15" r="4" fill="#FFFFFF"/>
          <path d="M -68 12 Q -50 22 -42 10" stroke="#9A3412" stroke-width="5" stroke-linecap="round" fill="none"/>
        </g>

        ${isA ? `
        <!-- A面：三顆水泡泡 -->
        <circle cx="215" cy="445" r="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
        <circle cx="195" cy="402" r="16" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
        <circle cx="218" cy="352" r="22" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/>
        ` : ``}
      </svg>`;
    }
  },
  {
    id: 14,
    name: "甜筒冰淇淋",
    diffHint: "頂端有紅櫻桃 ↔ 櫻桃不見、被咬了一口",
    category: "加碼童趣圖案",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 脆皮甜筒 -->
        <path d="M 205 465 L 435 465 L 320 795 Z" fill="#F59E0B" stroke="#B45309" stroke-width="7" stroke-linejoin="round"/>
        <!-- 甜筒格紋 -->
        <path d="M 235 465 L 365 655 M 295 465 L 392 595 M 365 465 L 415 535 M 405 465 L 275 655 M 345 465 L 248 595 M 275 465 L 225 535"
              stroke="#B45309" stroke-width="5" opacity="0.65"/>

        <!-- 草莓冰淇淋球 -->
        <circle cx="320" cy="355" r="135" fill="#F472B6" stroke="#DB2777" stroke-width="7"/>
        <!-- 冰淇淋波浪裙邊 -->
        <path d="M 178 445 C 165 495, 235 505, 252 465 C 275 510, 365 510, 388 465 C 405 505, 475 495, 462 445 Z"
              fill="#F472B6" stroke="#DB2777" stroke-width="7"/>

        ${isA ? `
        <!-- A面：頂端有一顆鮮紅櫻桃與櫻桃梗 -->
        <path d="M 320 185 C 335 120, 385 95, 415 105" stroke="#991B1B" stroke-width="7" stroke-linecap="round" fill="none"/>
        <circle cx="320" cy="205" r="38" fill="#EF4444" stroke="#991B1B" stroke-width="6"/>
        <circle cx="306" cy="192" r="10" fill="#FFFFFF"/>
        ` : `
        <!-- B面：沒有櫻桃，且右上角被咬了一大口齒痕 -->
        <circle cx="415" cy="255" r="55" fill="#FFFFFF"/>
        <circle cx="445" cy="295" r="45" fill="#FFFFFF"/>
        <circle cx="375" cy="225" r="45" fill="#FFFFFF"/>
        <path d="M 332 222 C 355 268, 395 298, 452 332" stroke="#DB2777" stroke-width="7" stroke-linecap="round" fill="none"/>
        `}

        <!-- 冰淇淋笑臉 -->
        <circle cx="275" cy="365" r="12" fill="#1E293B"/>
        <circle cx="271" cy="361" r="4" fill="#FFFFFF"/>
        <circle cx="365" cy="365" r="12" fill="#1E293B"/>
        <circle cx="361" cy="361" r="4" fill="#FFFFFF"/>
        <path d="M 295 398 Q 320 422 345 398" stroke="#831843" stroke-width="7" stroke-linecap="round" fill="none"/>
      </svg>`;
    }
  },
  {
    id: 15,
    name: "夜空貓頭鷹",
    diffHint: "貓頭鷹張大眼睛 ↔ 貓頭鷹閉眼睡覺",
    category: "加碼童趣圖案",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 夜空圓形背景與新月 -->
        <circle cx="320" cy="435" r="245" fill="#1E1B4B"/>
        <path d="M 195 245 C 155 265, 155 325, 195 345 C 172 320, 172 270, 195 245 Z" fill="#FDE047"/>
        <circle cx="455" cy="255" r="7" fill="#FEF08A"/>
        <circle cx="485" cy="315" r="5" fill="#FEF08A"/>
        <circle cx="155" cy="415" r="6" fill="#FEF08A"/>

        <!-- 樹枝 -->
        <path d="M 75 615 L 565 615" stroke="#78350F" stroke-width="28" stroke-linecap="round"/>
        <path d="M 485 615 Q 525 575 555 568" stroke="#78350F" stroke-width="14" stroke-linecap="round" fill="none"/>
        <path d="M 555 568 C 575 545, 605 555, 595 582 C 578 592, 560 582, 555 568 Z" fill="#22C55E"/>

        <!-- 貓頭鷹身體與耳朵毛角 -->
        <path d="M 215 335 L 185 255 L 265 295 Z" fill="#8B5CF6"/>
        <path d="M 425 335 L 455 255 L 375 295 Z" fill="#8B5CF6"/>
        <ellipse cx="320" cy="455" rx="135" ry="155" fill="#8B5CF6" stroke="#5B21B6" stroke-width="6"/>
        <!-- 淺紫色肚皮 -->
        <ellipse cx="320" cy="505" rx="88" ry="95" fill="#DDD6FE"/>
        <path d="M 285 475 Q 300 490 315 475 M 325 475 Q 340 490 355 475 M 265 515 Q 280 530 295 515 M 305 515 Q 320 530 335 515 M 345 515 Q 360 530 375 515"
              stroke="#8B5CF6" stroke-width="6" stroke-linecap="round" fill="none"/>

        <!-- 翅膀 -->
        <path d="M 192 415 C 150 455, 160 545, 205 565 C 215 515, 210 455, 192 415 Z" fill="#6D28D9"/>
        <path d="M 448 415 C 490 455, 480 545, 435 565 C 425 515, 430 455, 448 415 Z" fill="#6D28D9"/>

        <!-- 大眼框 -->
        <circle cx="265" cy="375" r="52" fill="#FEF08A" stroke="#5B21B6" stroke-width="6"/>
        <circle cx="375" cy="375" r="52" fill="#FEF08A" stroke="#5B21B6" stroke-width="6"/>

        ${isA ? `
        <!-- A面：張大圓眼睛 -->
        <circle cx="265" cy="375" r="26" fill="#1E293B"/>
        <circle cx="256" cy="366" r="9" fill="#FFFFFF"/>
        <circle cx="375" cy="375" r="26" fill="#1E293B"/>
        <circle cx="366" cy="366" r="9" fill="#FFFFFF"/>
        ` : `
        <!-- B面：閉上眼睛睡覺 -->
        <path d="M 232 375 Q 265 408 298 375" stroke="#1E293B" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M 342 375 Q 375 408 408 375" stroke="#1E293B" stroke-width="9" stroke-linecap="round" fill="none"/>
        `}

        <!-- 橘黃色尖嘴與腳爪 -->
        <polygon points="302,405 338,405 320,442" fill="#F97316" stroke="#C2410C" stroke-width="4"/>
        <g fill="#F97316" stroke="#C2410C" stroke-width="3">
          <ellipse cx="265" cy="612" rx="10" ry="16"/>
          <ellipse cx="282" cy="612" rx="10" ry="16"/>
          <ellipse cx="358" cy="612" rx="10" ry="16"/>
          <ellipse cx="375" cy="612" rx="10" ry="16"/>
        </g>
      </svg>`;
    }
  },
  {
    id: 16,
    name: "紅蘋果與小蟲",
    diffHint: "完整的大紅蘋果 ↔ 蘋果裡鑽出綠色毛毛蟲",
    category: "加碼童趣圖案",
    renderSVG: (side) => {
      const isA = side === 'A';
      return `
      <svg viewBox="0 0 640 900" xmlns="http://www.w3.org/2000/svg">
        <!-- 底部柔和陰影 -->
        <ellipse cx="320" cy="725" rx="175" ry="25" fill="#F1F5F9"/>

        <!-- 蘋果蒂頭與綠葉 -->
        <path d="M 320 315 Q 325 225 355 185" stroke="#78350F" stroke-width="18" stroke-linecap="round" fill="none"/>
        <path d="M 332 245 C 395 195, 485 210, 495 265 C 435 305, 365 285, 332 245 Z" fill="#22C55E" stroke="#15803D" stroke-width="6"/>

        <!-- 紅蘋果主體 -->
        <path d="M 320 315
                 C 245 275, 115 315, 115 475
                 C 115 635, 225 725, 295 715
                 C 312 712, 328 712, 345 715
                 C 415 725, 525 635, 525 475
                 C 525 315, 395 275, 320 315 Z"
              fill="#EF4444" stroke="#B91C1C" stroke-width="8"/>

        <!-- 蘋果高光 -->
        <path d="M 168 415 C 155 465, 165 535, 185 575" stroke="#FCA5A5" stroke-width="16" stroke-linecap="round" fill="none"/>

        ${!isA ? `
        <!-- B面：右邊鑽出一隻可愛的綠色毛毛蟲 -->
        <ellipse cx="475" cy="465" rx="26" ry="34" fill="#7F1D1D"/>
        <circle cx="495" cy="462" r="32" fill="#84CC16" stroke="#4D7C0F" stroke-width="5"/>
        <circle cx="535" cy="442" r="34" fill="#84CC16" stroke="#4D7C0F" stroke-width="5"/>
        <circle cx="565" cy="405" r="38" fill="#A3E635" stroke="#4D7C0F" stroke-width="5"/>
        <circle cx="555" cy="395" r="7" fill="#1E293B"/>
        <circle cx="580" cy="395" r="7" fill="#1E293B"/>
        <path d="M 555 418 Q 568 430 580 418" stroke="#365314" stroke-width="5" stroke-linecap="round" fill="none"/>
        <!-- 毛毛蟲觸角 -->
        <path d="M 555 368 Q 545 342 535 345 M 575 368 Q 588 342 598 345" stroke="#4D7C0F" stroke-width="5" stroke-linecap="round" fill="none"/>
        ` : ``}
      </svg>`;
    }
  }
];

// 第 17 & 18 張：完整還原照片中的兩張黃色「封面＋遊戲說明書卡」（每張同樣 寬 6.4cm × 高 9.0cm）
const RULES_CARDS = [
  {
    id: 17,
    name: "遊戲封面與規則(一)",
    diffHint: "A面：大家來找碴封面 ↔ B面：遊戲配件、目標、準備",
    category: "遊戲說明書卡",
    renderHTML: (side) => {
      if (side === 'A') {
        // 完整還原 S__41648139_0 上半部封面
        return `
        <div style="width:100%;height:100%;background:radial-gradient(circle at 22% 22%, #FDE047 16%, transparent 17%), radial-gradient(circle at 78% 28%, #FDE047 18%, transparent 19%), radial-gradient(circle at 25% 75%, #FDE047 18%, transparent 19%), radial-gradient(circle at 75% 78%, #FDE047 16%, transparent 17%), #EAB308;padding:4mm 4mm;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;color:#1E293B;position:relative;overflow:hidden;">
          <div style="text-align:center;margin-top:0.5mm;">
            <div style="font-size:11.5pt;font-weight:900;color:#1E40AF;letter-spacing:0.5px;text-shadow:1.2px 1.2px 0 #FFF, -1px -1px 0 #FFF;">Schau mal!</div>
            <div style="font-size:21pt;font-weight:900;color:#1E3A8A;line-height:1.15;margin:0.8mm 0;text-shadow:1.8px 1.8px 0 #FFF, -1.2px -1.2px 0 #FFF;">大家來<span style="display:inline-block;background:#1D4ED8;color:#FFF;border-radius:50%;width:8.8mm;height:8.8mm;line-height:8.6mm;font-size:15.5pt;border:2px solid #FFF;vertical-align:middle;">找</span>碴！</div>
            <div style="display:inline-block;background:#991B1B;color:#FEF08A;font-size:8pt;font-weight:900;padding:0.5mm 2.8mm;border-radius:2mm;letter-spacing:1px;box-shadow:0 1px 2px rgba(0,0,0,0.2);">迷你版 / 完整版</div>
          </div>

          <div style="background:#1E293B;color:#FFFFFF;font-size:7.6pt;font-weight:900;text-align:center;padding:1.2mm 1.5mm;border-radius:2mm;letter-spacing:0.3px;">
            你能最快看出哪張牌被翻面了嗎？
          </div>

          <!-- 中央卡牌示意盒 -->
          <div style="background:#FEF9C3;border-radius:3mm;padding:2.2mm;border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,0.18);text-align:center;">
            <div style="display:flex;justify-content:center;gap:1.5mm;height:27mm;align-items:center;">
              <div style="width:16.5mm;height:23.5mm;border:1px solid #CBD5E1;border-radius:1.8mm;background:#FFF;padding:0.6mm;transform:rotate(-6deg);box-shadow:0 1px 3px rgba(0,0,0,0.15);">${CARDS_DATA[5].renderSVG('A')}</div>
              <div style="width:16.5mm;height:23.5mm;border:1px solid #CBD5E1;border-radius:1.8mm;background:#FFF;padding:0.6mm;z-index:2;box-shadow:0 2px 5px rgba(0,0,0,0.2);">${CARDS_DATA[4].renderSVG('A')}</div>
              <div style="width:16.5mm;height:23.5mm;border:1px solid #CBD5E1;border-radius:1.8mm;background:#FFF;padding:0.6mm;transform:rotate(6deg);box-shadow:0 1px 3px rgba(0,0,0,0.15);">${CARDS_DATA[11].renderSVG('A')}</div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.92);border-radius:2mm;padding:1.2mm 2.5mm;font-size:7.2pt;font-weight:900;color:#1E293B;">
            <span>🎂 4歲以上</span>
            <span>👥 2-5人</span>
            <span>⏱️ 約5分鐘</span>
          </div>
        </div>`;
      } else {
        // 完整還原 S__41648140_0 上半部說明書（遊戲配件、遊戲目標、遊戲準備、進行遊戲前半）
        return `
        <div style="width:100%;height:100%;background:#FEF3C7;padding:3.8mm 4mm;box-sizing:border-box;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;color:#1E293B;font-size:6.8pt;line-height:1.42;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.8pt;padding:0.4mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">遊戲配件</div>
              <div style="font-weight:800;font-size:7.2pt;">12 張（或 16 張）雙面紙牌</div>
            </div>
            <div style="background:#FFFFFF;border:1px solid #D97706;border-radius:1.8mm;padding:1mm 2mm;font-size:6.5pt;font-weight:900;text-align:center;line-height:1.3;">
              <div>🎂 4+ &nbsp; 👥 2-3</div>
              <div>⏱️ 5 min</div>
            </div>
          </div>

          <div>
            <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.8pt;padding:0.4mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">遊戲目標</div>
            <div style="text-align:justify;">每張紙牌的兩面都有幾乎相同的圖案，例如：花是含苞或是盛開著、太陽躲在雲後或是在雲端等等。<br>在遊戲中，一名小朋友偷偷將一張紙牌翻面，其他的小朋友試著找出它是哪一張？<br>誰最快發現不同之處，就可以從手中打出一張牌，最快將手牌出完的人贏得勝利！</div>
          </div>

          <div>
            <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.8pt;padding:0.4mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">遊戲準備</div>
            <div style="text-align:justify;">依玩家人數每名玩家分到一定數量的牌放在自己面前：<br><b>• 2 名玩家 — 4 張牌 &nbsp;&nbsp; • 3 名玩家 — 3 張牌</b><br>此外，將 3 張牌放到桌面中央，任何一面朝上皆可，將剩餘的紙牌放回盒中。</div>
          </div>

          <div style="font-size:6.2pt;color:#78350F;text-align:right;font-weight:700;">（接續說明卡二 ➔）</div>
        </div>`;
      }
    }
  },
  {
    id: 18,
    name: "遊戲規則(二)與封底",
    diffHint: "A面：進行遊戲、結束、父母建議 ↔ B面：產品規格封底",
    category: "遊戲說明書卡",
    renderHTML: (side) => {
      if (side === 'A') {
        // 完整還原 S__41648140_0 下半部說明書（進行遊戲、遊戲結束、給父母的建議 & 和幼兒遊戲）
        return `
        <div style="width:100%;height:100%;background:#FEF3C7;padding:3.6mm 4mm;box-sizing:border-box;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;color:#1E293B;font-size:6.4pt;line-height:1.36;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.5pt;padding:0.3mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">進行遊戲</div>
            <div style="text-align:justify;">從最年輕的玩家開始，其他的玩家用手把眼睛遮住，起始玩家從已在桌面中央的牌中選一張，並將它翻面，在說出：<b>「大家來找碴！」</b>之後，所有玩家張開眼睛，並且盡快找出哪一張牌被翻面，但每名玩家只有一次機會！<br>最先找出正確的牌的人可以將他的一張手牌放到桌面中央，並且成為下一名翻牌的玩家。如果沒有玩家找到正確的牌時，則剛才翻牌的玩家可以再將他的一張牌放到桌面中央，並且得到下一次翻牌的資格。</div>
          </div>

          <div>
            <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.5pt;padding:0.3mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">遊戲結束</div>
            <div style="text-align:justify;">遊戲在任何一名玩家將他最後一張牌放到桌面中央時結束，他也是本次遊戲的勝利玩家。</div>
          </div>

          <div>
            <div style="display:inline-block;background:#1E293B;color:#FEF3C7;font-weight:900;font-size:7.5pt;padding:0.3mm 1.8mm;border-radius:1.2mm;margin-bottom:0.8mm;">給父母的建議 & 和幼兒遊戲</div>
            <div style="text-align:justify;">即使幼兒也可以進行本遊戲並且得到樂趣，在這種情況下，最好減少遊戲中卡片的數量，並且鼓勵你的小孩用說故事的方式去描述紙牌上的變化：「狗狗睡著了」、「綠燈變紅燈了」或是「小螞蟻爬到香菇上了」。這些模擬情境的小故事可以幫助你的小孩記憶紙牌上的改變。</div>
          </div>
        </div>`;
      } else {
        // 完整還原 S__41648139_0 下半部封底與圖鑑清單
        return `
        <div style="width:100%;height:100%;background:#EAB308;padding:3.8mm 4mm;box-sizing:border-box;font-family:'Microsoft JhengHei','PingFang TC',sans-serif;color:#1E293B;font-size:6.3pt;line-height:1.38;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="background:#1E293B;color:#FEF08A;font-weight:900;font-size:7.6pt;padding:1.2mm 2mm;border-radius:1.8mm;text-align:center;">
            全套雙面找碴卡牌圖鑑一覽
          </div>

          <div style="background:rgba(255,255,255,0.9);border-radius:2mm;padding:2mm 2.5mm;font-size:6pt;line-height:1.45;">
            <div><b>01. 變色龍</b>：棕色 ↔ 綠色</div>
            <div><b>02. 破殼小雞</b>：蛋殼在頭上 ↔ 掉在地上</div>
            <div><b>03. 神祕寶箱</b>：蓋子打開 ↔ 蓋子關上</div>
            <div><b>04. 馬戲團小丑</b>：開心笑臉 ↔ 難過哭臉</div>
            <div><b>05. 生日蛋糕</b>：蠟燭點燃 ↔ 中間吹熄</div>
            <div><b>06. 童話小木屋</b>：冒煙有小鳥 ↔ 關窗沒煙</div>
            <div><b>07. 陽光向日葵</b>：含苞待放 ↔ 燦爛盛開</div>
            <div><b>08. 太陽與白雲</b>：躲在雲後 ↔ 高掛雲端</div>
            <div><b>09. 可愛小狗狗</b>：醒著搖尾 ↔ 趴著睡覺</div>
            <div><b>10. 馬路紅綠燈</b>：綠燈通行 ↔ 紅燈停止</div>
            <div><b>11. 香菇與螞蟻</b>：在草地上 ↔ 爬上香菇頂</div>
            <div><b>12. 戴帽小男孩</b>：戴藍色帽子 ↔ 沒戴帽子</div>
            <div><b>13~16 加碼卡</b>：金魚/冰淇淋/貓頭鷹/紅蘋果</div>
          </div>

          <div style="border-top:1px solid #78350F;padding-top:1mm;font-size:6pt;font-weight:700;display:flex;justify-content:space-between;">
            <span>卡牌尺寸：6.4 × 9.0 cm</span>
            <span>適合年齡：4歲以上</span>
          </div>
        </div>`;
      }
    }
  }
];

