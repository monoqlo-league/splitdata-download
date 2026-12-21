// ダウンロードの記録先。
// スプレッドシートに貼ったスクリプトを「ウェブアプリ」として公開したときのURL
// (https://script.google.com/macros/s/…/exec)を、下の "" の中に貼る。
// 空のままでもページは使えるが、誰が取得したかは記録されない。
window.SPLITDATA_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycbzjx9tXop-4FMulI-3YrrnXmNbuBb7bPJsQS_vvbxHmwhgMXJzqzeYIDUcHBxjlL2avAA/exec",
  // ゲームデータのアップロード(upload.html)の「GitHubでログイン」。GitHub App の Client ID と、gas/Login.gs を公開したURL。
  githubClientId: "Iv23liNkQ0xAhkmZxkmP",
  loginEndpoint: "https://script.google.com/macros/s/AKfycbyay9cfm2PfN5GTJBC7bz11klTVq_T9eFIK1M2hRVWBzvFHqg87upWaHDm4jw94w1y-3A/exec",
};
