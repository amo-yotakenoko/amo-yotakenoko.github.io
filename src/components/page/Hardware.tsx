import { Container, Row, Col } from "react-bootstrap";
import YouTube from "../Youtube";
import Tweet from "../Tweet";

export const PC = () => {
  const items: [string, number][] = [
    ["AMD Ryzen 7 5700X", 25000],
    ["B550 AORUS ELITE V2", 15980],
    ["CT2K16G4DFRA32A DDR4-3200 32GB", 9980],
    ["CPUクーラー K6-BK", 2979],
    ["NVIDIA RTX 3060 12GB", 36980],
    ["LEGEND 700 NVMe SSD 512GB", 3980],
    ["玄人志向 650W KRPW-BR650W/85+", 7919],
    ["TP-Link WiFi + Bluetooth USB", 1680],
    ["UtechSmart ゲーミングマウス", 5699],
    ["MAONO USB マイク DGM20S", 5659],
    ["ANTEC Nine Hundred Two（中古）", 550],
    ["ドンキのウェブカメラ", 1500],
    ["ハードオフのキーボード", 1100],
  ];

  const total = items.reduce((sum: number, item) => sum + item[1], 0);

  return (
    <div id="PCAbout" className="w-full py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">自作PC</h1>
          <h4 className="text-lg text-gray-600">
            クリスマスセールの時に揃えました
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-400 border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-400 p-2 text-left">物</th>
                <th className="border border-gray-400 p-2 text-left">
                  値段/円
                </th>
              </tr>
            </thead>

            <tbody>
              {items.map(([name, price], i) => (
                <tr key={i}>
                  <td className="border border-gray-400 p-2">{name}</td>
                  <td className="border border-gray-400 p-2">{price}</td>
                </tr>
              ))}

              <tr className="bg-gray-50 font-bold">
                <td className="border border-gray-400 p-2">計</td>
                <td className="border border-gray-400 p-2">{total}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export const Tap = () => {
  return (
    <Container id="tapAbout">
      <Row>
        <Col lg={12} xs={12}>
          <div className="title">
            <h1>遠隔操作電源タップマシン</h1>
            <h4>要するにSwitchBot</h4>
          </div>
          DiscordBotから母がやってる家庭菜園の水耕栽培ポンプとライトのオンオフができるようにしました。
          <br />
        </Col>

        <Col lg={6} xs={6}>
          使ったもの
          <ul>
            <li>HackUの賞品で頂いたRaspberry Pi Zero W</li>
            <li>家にあった電源タップ</li>
            <li>家にあったサーボモーター</li>
            <li>家にあったLEGO</li>
          </ul>
        </Col>
        <Col lg={6} xs={6}>
          <img
            src="images/hardware/tap.gif"
            alt="遠隔操作電源タップマシン"
            className="rounded-lg w-full"
          />
        </Col>
      </Row>
    </Container>
  );
};
export const LightTracker = () => {
  return (
    <Container id="tapAbout">
      <Row>
        <Row className="align-items-center">
          <Col lg={6} xs={12}>
            <div className="title">
              <h1>モーションキャプチャ</h1>
              <h4>卒論の続き</h4>
            </div>
            アドレサブルLEDを3台のウェブカメラで撮影し、位置を推定する。
            <br />
            一般的にモーショントラッカーでは発光デバイスとカメラのタイミング同期のための無線通信が必要
            　→LEDごとに異なる発光パターンを割り当てることで、最大26個のLEDを識別できる。
          </Col>
          <Col lg={6} xs={12} className="mt-3">
            <YouTube
              videoUrl="https://www.youtube.com/embed/uEnLTTnOIug"
              autoplay={false}
            />
          </Col>
        </Row>
      </Row>
    </Container>
  );
};


export const LeatherKeyboard = () => {
  return (
    <Container className="py-5">
      {/* タイトル＋紹介 */}
      <Row className="pb-4 align-items-center">
        <Col lg={12}>
          <div className="title">
            <h1>レザークラフトキーボード</h1>
            <h5> ??「Razerのキーボード持ってる?」<br/> 私「Leather(牛革)のキーボードなら作ったよ」</h5>
          </div>
          <p className="mt-3">
                      レザークラフトに電子部品を差し込んで裏で空中配線して左手デバイスにしました
                      <br />
                      ガスケットマウント(キースイッチが固定されない)状態になるので打ち心地がよくなった気がします。
          </p>
        </Col>
      
      </Row>

      {/* 画像ギャラリー */}
      <Row className="py-4 border-top align-items-center">
        <Col md={4} className="mb-3 mb-md-0">
          <img
            src="/images/hardware/leatherKeyboard1.webp"
            alt="レザークラフトキーボード"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
        </Col>

        <Col md={4} className="mb-3 mb-md-0">
          <img
            src="/images/hardware/leatherKeyboard2.webp"
            alt="レザークラフトキーボード"
            className="aspect-[4/3] w-full rounded-lg object-cover"
            loading="lazy"
          />
        </Col>
        <Col md={4}>
          <img
            src="/images/hardware/leatherKeyboardDemo.webp"
            alt="レザークラフトキーボードのデモ"
            className="aspect-[4/3] w-full rounded-lg object-cover"
            loading="lazy"
          />
        </Col>
      </Row>

      {/* 詳しい記事 */}
      <Row className="py-4 border-top">
        <Col xs={12} className="d-flex justify-content-center">
          <iframe
            className="note-embed"
            src="https://note.com/embed/notes/n0f965e8ee195"
            style={{
              border: 0,
              display: "block",
              width: "100%",
              maxWidth: 494,
              padding: 0,
              margin: "10px 0px",
              position: "static",
              visibility: "visible",
            }}
            height={400}
            title="レザークラフトキーボード"
          />
        </Col>
      </Row>

      {/* <div className="mt-4 text-center">
        <Button variant="primary" className="moreButton">
          詳しく見る
        </Button>
      </div> */}
    </Container>
  );
};



export const VrTeleoperation = () => {
  return (
    <Container className="py-5">
      {/* タイトル＋紹介 */}
      <Row className="pb-4 align-items-center">
        <Col lg={12}>
          <div className="title">
            <h1>VRテレオペレーション試作</h1>
            <h5>VRから6軸ロボット2台を操縦</h5>
          </div>
        </Col>
      </Row>

      <Row className="py-4 border-top align-items-center">
        
        <Col md={6}>
          <img
            src="/images/hardware/VrRobot/freecad.jpg"
            alt="FreeCADで設計した卓上ロボット"
            className="aspect-[16/9] w-full rounded-lg object-cover"
            loading="lazy"
          />
          <p className="mt-2 text-center text-gray-600">FreeCADで設計</p>
              </Col>
                 <Col md={6}>
          <img
            src="/images/hardware/VrRobot/caption.jpg"
            alt="ロボット本体"
            className="aspect-[16/9] w-full rounded-lg object-cover"
            loading="lazy"
          />
          <p className="mt-2 text-center text-gray-600">3Dプリンタで出力して組み立て</p>
        </Col>
          </Row>
          
          <Col md={12} className="mb-3 mb-md-0">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/ne75_5S30LA?si=8tuJcCDaUMAbhD9Q"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-[16/9] w-full rounded-lg h-auto"
          />
        </Col>

      <Row className="py-4 border-top">
        <Col md={6} className="mb-3 mb-md-0">
                  <Tweet url="https://x.com/takenok58914745/status/2109435126623117553" />
                  最初はMediaPipeを使ってVtuberを現実世界に出せないかの試作だった
        </Col>
        <Col md={6}>
          <Tweet url="https://x.com/takenok58914745/status/2132108535265992873" />
        </Col>
      </Row>
    </Container>
  );
};