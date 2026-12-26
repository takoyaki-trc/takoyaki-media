# NANA GAME WORLD / たこ焼きファーム 3D

2026-12-27　v1.0 ゲスト体験版

## 公開先と範囲

- [ポータル](https://takoyaki-card.com/portal/) と [新農場](https://takoyaki-card.com/portal/farm/) を独立して追加。GitHub Pages の既存トップ、ゲームの街、従来のファーム、クロニクル、Cloudflare Worker には変更なし。
- このフォルダをそのまま配信できる静的サイト。サーバーのルートをリポジトリ直下にしてローカル確認する場合は `python3 -m http.server 8080` で起動し、`http://localhost:8080/portal/` を開く。モジュール・フォント・WebGLのため file URL は使用しない。
- ポータルは4つのメイン入口と既存ゲーム・ショップ・カード関連ページへのショートカットを収録。トップのOCTO表示は同じオリジンの `roten_v1_octo` を読み取る。サーバー残高を同期しない。従来の引き継ぎは従来の画面へ案内する。
- 新農場の試遊OCTOは最初に1,500、初回の島は1,000。特別コインは初回の販売で1枚、ルナコインは5皿ごとと「ひとり大会」の達成時に付与。金額・人口・待ち時間はテスト値。購入・納品・大会はこのブラウザ内のシミュレーション。共通OCTOの決済、実物カードの特典発行、オンラインの順位・訪問・対戦は接続していない。ローカルデータを正式な資産として受け入れない。
- ゲスト用保管先は localStorage の `nana.world.guest.v1`（プロフィールとお気に入り）と `nana.farm.guest.v1`（3D農場）。マイページから JSON で書き出し・復元可能。復元時は形式と状態を検査し、確認してから反映。他ゲームのセーブ、ウォレット、認証情報はエクスポートしない。

## 操作

島を買う → 一括収穫 → 料理・販売 → 具材を選んで焼く → 販売 → 建築 → 家を選ぶ → 草地の＋を選び確定。建物をタップすると移動できる。画面のドラッグで視点を回転、ピンチでズーム。おさんぽはスティックまたは矢印キーとWASDで操作。3Dに対応しない環境は平面の操作マップに切り替える。

青い屋根の家を増やして住民を招く。3人でコーン、5人でにわとり小屋と釣り場、7人で公園、9人で風車、13人でホテル、19人で灯台が解放。トロフィーからひとり大会を確認できる。マイランドの景色は持ち物から変更できる。

## 任意の Google 連携

ゲスト試遊を優先し、`cloud/config.js` の `GOOGLE_CLIENT_ID` を空にしてある。無設定時は Google のスクリプトやサービスを読み込まない。

1. 運営者の Google Cloud プロジェクトで Google Drive API を有効にし、Google Auth Platform のブランド・対象ユーザー・スコープを設定する。テスト中は必要なアカウントをテストユーザーに追加。
2. ウェブアプリの OAuth クライアントを作り、承認済みの JavaScript 生成元に `https://takoyaki-card.com` を登録。開発用には別途 `http://localhost:8080` を使用可能。
3. 公開クライアント ID のみを `cloud/config.js` に設定。クライアントシークレットやアクセストークンは登録しない。
4. マイページから同意と保存を行い、別端末で同一アカウントから選択復元を確認。権限拒否・期限切れ・別アカウント・キャンセル時の挙動も確認。公開前にデータ利用の案内と公開範囲を運営者が確認する。

Google Identity Services の OAuth トークン方式でドライブのアプリ専用領域（drive.appdata）だけに手動バックアップする。トークンはページ内メモリ限定。保存ごとに新規ファイルを作成し、復元候補は直近5件。ページを離れると再接続が必要。既存ゲームの共通ログインと端末移行、自動同期、サーバー側の本人確認、通貨の権限管理は別途実装が必要。

- [Google ウェブクライアントの設定](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid)
- [OAuth トークン方式](https://developers.google.com/identity/oauth2/web/guides/use-token-model)
- [Google Drive アプリデータ](https://developers.google.com/workspace/drive/api/guides/appdata)

## 実装と確認

- `home.js` と `shared.js` がポータルと共通UI、`cloud/client.js` が保存入出力。`farm/sim.js` は収支・セーブ検証・解放条件、`game.js` は操作画面、`world.js` は画面描画とカメラ、`art.js` は立体モデル、`plate.js` は調理結果の描画。
- Node.js 22.18以降で `node --test portal/farm/sim.test.mjs`。既存ブラウザへ依存しない単体テスト。実Googleアカウント、実機のiOS/Android、有料特典のテストは未実施。
- Three.js r183、Lucideのアイコン、M PLUS Rounded 1c（日本語サブセット）、Lilita One は `vendor/` 内。ライセンスは `vendor/NOTICE.txt`。画像は本企画向けに新規制作。
