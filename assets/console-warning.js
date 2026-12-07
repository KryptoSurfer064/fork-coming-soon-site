/* Fork Radio: browser console safety warning */
(function () {
  if (!window.console || !console.log) return;
  var big = "color:#e0475b;font-size:44px;font-weight:800;font-family:system-ui,sans-serif;";
  var body = "color:#f3f1f8;background:#0a0614;font-size:15px;line-height:1.6;padding:6px 10px;font-family:system-ui,sans-serif;";
  var brand = "color:#45d07c;font-size:15px;font-weight:700;font-family:system-ui,sans-serif;";
  var dev = "color:#a684ff;font-size:13px;font-family:system-ui,sans-serif;";

  console.log("%cStop!", big);
  console.log(
    "%cThis is a browser feature for developers. If someone told you to copy and paste something here, " +
    "it is a scam. Pasting code here can give them access to your accounts or personal data.",
    body
  );
  console.log("%cFork Radio will never ask you to paste anything into this window.", brand);
  console.log(
    "%cAre you a developer? We're looking for a technical co-founder to help build Fork. " +
    "Say hi: instagram.com/forkradio",
    dev
  );
})();
