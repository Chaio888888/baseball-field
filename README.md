# 棒球球場 V1.3
獨立公開教育原型：https://chaio888888.github.io/baseball-field/
- [V1.3 球心定位、七段跟隨視窗與追蹤](https://chaio888888.github.io/baseball-field/camera-v1.3.html) · [學生 MD](STUDENT-v1.3.md)
- [V1.2 自動候選測速](https://chaio888888.github.io/baseball-field/v1.2.html) · [學生 MD](STUDENT-v1.2.md)
- [V1.1 人工測速](https://chaio888888.github.io/baseball-field/v1.1.html) · [學生 MD](STUDENT-v1.1.md)
- [V1.0 模擬](https://chaio888888.github.io/baseball-field/v1.0.html) · [學生 MD](STUDENT.md)

V1.3 先確認候選球心才追蹤；電子跟隨視窗、可控鏡頭對焦與變焦取決於手機/API。無真實三維景深或雷達驗收。影片本機暫存，請下載原片。Node 合成測試：`node seed-test-v1.3.cjs`。
# 棒球球場 V1.2
獨立公開教學測試，不與金門專案共用。公開入口：https://chaio888888.github.io/baseball-field/
- [V1.2 手機鏡頭、候選追蹤及區間測速](https://chaio888888.github.io/baseball-field/camera-v1.2.html) · [學生開發 MD](STUDENT-v1.2.md)
- [V1.1 人工測速歷史版](https://chaio888888.github.io/baseball-field/v1.1.html) · [學生 MD](STUDENT-v1.1.md)
- [V1.0 模擬歷史版](https://chaio888888.github.io/baseball-field/v1.0.html) · [學生 MD](STUDENT.md)

V1.2 使用手機錄影或匯入影片，固定側拍及實測距離校準後，自動找出亮色移動小物體候選、二維軌跡及區間均速估算。非已訓練的棒球辨識模型，並未通過球場實測；資料不足時拒測。影片不外傳，離頁前請下載原片。合成測試：`node tracker-test-v1.2.cjs`。

## V1.0 初版原說明（歷史）
# 棒球球場 V1.0
獨立公開教學模擬，無登入、無相機、無伺服器，僅用 localStorage 儲存匿名練習代號、模擬場次及設定。所有速度、時間、軌跡均為合成示意。球種、轉速、旋轉方向、機位是情境設定，尚未建立其物理模型；水平／垂直變化影響簡化圖形、距離和速度影響投球時間，離棒速度和仰角影響打擊模式、接傳和傳球速度影響捕手模式；回放格率為模擬步進、間隔為合成時間而非實際等待。未包含真實相機、影片匯入、多人授權、三維重建、正式統計或付費。不可用於科學量測或教練正式判定。
開啟 index.html 即可使用。學生使用 STUDENT.md 修改，歷史版本保留。
