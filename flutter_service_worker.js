'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".well-known/assetlinks.json": "31ee98eab040089356731c34ef94adae",
"404.html": "5ac8fdbab764b20fe17a9b10cd3c0589",
"assets/.dart_tool/package_config.json": "ba2a30cd9710928d85a50fcd31bdd761",
"assets/.dart_tool/package_config_subset": "65c29d1e69aefce987ef0d666196e8d7",
"assets/.dart_tool/version": "6aa17db508d68699d9c64469a2826f60",
"assets/AssetManifest.bin": "84ed570e8fb13d09528979fcd466f117",
"assets/AssetManifest.bin.json": "1c0facee3bfe03eebf8dd39ade410ab9",
"assets/AssetManifest.json": "3a9591d6512d0e3ea3f9fde6792e6398",
"assets/assets/images/google-play-badge-de.png": "7e2066c8302de54f8fee432d143a4cc1",
"assets/assets/images/nakbuch_icon.png": "a30e4f3d58b8a9d517bd553a043ee87e",
"assets/assets/images/NAK_Buch_squircle.png": "e86f2fc79e379b5897e963c7cbb7ef72",
"assets/assets/nakbuchNoCopyright_v5.3.0.json": "68e0415d3815e326d5c2de53b1978231",
"assets/assets/piano/b00.ogg": "9b88c9905a83cc349ce796d63b6d5a3c",
"assets/assets/piano/b10.ogg": "c90ef44bfcc9596dc454f48ddb95fd10",
"assets/assets/piano/b11.ogg": "1e134ef0d441d560741ac8f2c96f36f8",
"assets/assets/piano/b12.ogg": "4aa4cebdd1de9ce94e5827be3366675e",
"assets/assets/piano/b13.ogg": "3010e7759fcf7f649265eef09c9690a4",
"assets/assets/piano/b14.ogg": "98276d86d7955ac7746837b04f8110b6",
"assets/assets/piano/b20.ogg": "37b656b7f4d279620d512a9cb62aeb73",
"assets/assets/piano/b21.ogg": "917002aa62984126395889b4514e4300",
"assets/assets/piano/b22.ogg": "1ed023cddbb22fbbd5cae078070348af",
"assets/assets/piano/b23.ogg": "bb1120ef38df31ce2f8c783cbae6fb77",
"assets/assets/piano/b24.ogg": "24c5e17f8f6a854f97683e723c5baea7",
"assets/assets/piano/b30.ogg": "48cc40353be5cc795bd650cb0a015490",
"assets/assets/piano/b31.ogg": "6eca3867f19d792dc6f2521b16f26571",
"assets/assets/piano/b32.ogg": "bc85bacf973aff5b458aac369d900a20",
"assets/assets/piano/b33.ogg": "f7b12e18e9b4a6aa5eca01bd63ed35ee",
"assets/assets/piano/b34.ogg": "2d72ee0145c9db21e1587a71821c74ca",
"assets/assets/piano/b40.ogg": "8520b7b86b6e27a3ec151028140c92c8",
"assets/assets/piano/b41.ogg": "c0df3d850ef7705fc02c2b2a48b370f0",
"assets/assets/piano/b42.ogg": "fe76421e370fa0f69141555fc015be7b",
"assets/assets/piano/b43.ogg": "5ede4a351de2eef6d6099bfce63345ea",
"assets/assets/piano/b44.ogg": "fe46be7841d470bcaa551b8fb7332894",
"assets/assets/piano/b50.ogg": "c115800ee7346f78f354a955dd7e0d67",
"assets/assets/piano/b51.ogg": "af9f01bd1f88b87a374ce2d40340f000",
"assets/assets/piano/b52.ogg": "e18fd00677cf23a0fe1ab9c4f6ff99a2",
"assets/assets/piano/b53.ogg": "b8313790de10fef60597251173bdb995",
"assets/assets/piano/b54.ogg": "4cfee98b2b40c528601d097fb8cedf59",
"assets/assets/piano/b60.ogg": "84a94282910732686244ca1ee830f245",
"assets/assets/piano/b61.ogg": "d3b367f6540f3e515dbabdbaab7da348",
"assets/assets/piano/b62.ogg": "111034a805c02e1f1124de043da5348c",
"assets/assets/piano/b63.ogg": "6a90bb6d4d01d5fde97d9ed76aa84097",
"assets/assets/piano/b64.ogg": "f06f2de86c7ca0fc004a2925632c7ab3",
"assets/assets/piano/b70.ogg": "c1f77c8c63f4fe21729ec09aa1d530c9",
"assets/assets/piano/b71.ogg": "7f4a627ee17b2afc24d95193c18793fd",
"assets/assets/piano/b72.ogg": "2405f676b24af582b60703ccd5f8bd1b",
"assets/assets/piano/b73.ogg": "9bc629a388dd56336b32ac58dbf5ddd0",
"assets/assets/piano/b74.ogg": "bf62e5ff5fde96c3b84e9e9e67f5e70d",
"assets/assets/piano/w00.ogg": "498fd39ad3e44eeb6e2e49ebe64e3e8c",
"assets/assets/piano/w01.ogg": "3c537f1b339a4fa6c7cba7c2d5c18ed7",
"assets/assets/piano/w10.ogg": "f90f233cc97955a56e3a8dbd3071f8f5",
"assets/assets/piano/w11.ogg": "58cdb6f7b66628f042611f3b3fd662b6",
"assets/assets/piano/w12.ogg": "bdd1688d35b596f3798744592b46f0f2",
"assets/assets/piano/w13.ogg": "0acd29761660ce3dd361ae17620cc202",
"assets/assets/piano/w14.ogg": "6a18f4063bf7b118a31264839da6b5fb",
"assets/assets/piano/w15.ogg": "750293f0432c63bb320880a023bc11e0",
"assets/assets/piano/w16.ogg": "377866ce7396d86616ab1de194112733",
"assets/assets/piano/w20.ogg": "49545323021988981f125ce80d009364",
"assets/assets/piano/w21.ogg": "db0c6e812d10c6ee55caa674912cd5bb",
"assets/assets/piano/w22.ogg": "254e991977b61c52c97aa1f99c5ce9e3",
"assets/assets/piano/w23.ogg": "04b067bd7d29a85fa8f57e633cbc9885",
"assets/assets/piano/w24.ogg": "3273c84ff021094ff59dd75402760ff5",
"assets/assets/piano/w25.ogg": "a7bccd1cc976ee22f4a088c4c19fa351",
"assets/assets/piano/w26.ogg": "6fd2acd9a815db34904e6c97a45b7ed4",
"assets/assets/piano/w30.ogg": "a7db710ba1a34c16ae8cd575884681b7",
"assets/assets/piano/w31.ogg": "29a0e9afe4f5f47eb5ec7278281bcf30",
"assets/assets/piano/w32.ogg": "7e7a679f7a9f21661bcf3a002d32d1bd",
"assets/assets/piano/w33.ogg": "124860e15a23bce6a432fe1a5fa8df14",
"assets/assets/piano/w34.ogg": "5c64749d62a6c34c5bad85797f87dd3f",
"assets/assets/piano/w35.ogg": "f8ae2ffd9e092fd1824f220fe29e9d83",
"assets/assets/piano/w36.ogg": "31d523c17e5cda5b8a010def7a80a2a3",
"assets/assets/piano/w40.ogg": "85473af0740e7127390f21b2ebe6df8b",
"assets/assets/piano/w41.ogg": "077d9f4f7e244df5c592954c18920089",
"assets/assets/piano/w42.ogg": "f5b289ccdbe134feabc7fbec3b09a34f",
"assets/assets/piano/w43.ogg": "53109f9dc064da5ac92c034cc892f5e4",
"assets/assets/piano/w44.ogg": "786b352403758114d69c8e3620a7fbdb",
"assets/assets/piano/w45.ogg": "94fa598de27ccaa999cba3d080e6a604",
"assets/assets/piano/w46.ogg": "5ec35df1a2269ee3cc9dda067bd7d500",
"assets/assets/piano/w50.ogg": "80f9dc91ccd838b572c848207c295120",
"assets/assets/piano/w51.ogg": "8670c62271b56a4cec134fc04327ac27",
"assets/assets/piano/w52.ogg": "52dd6c10aa2ff459ea0de94edd572314",
"assets/assets/piano/w53.ogg": "ff8cf2873a2e6396a8d17a376898de76",
"assets/assets/piano/w54.ogg": "4a078dd8a29b7a216ac68569f35573f6",
"assets/assets/piano/w55.ogg": "17be7d3a0145587999f65245b4580ab8",
"assets/assets/piano/w56.ogg": "53d3ebcb112a038dc82554b30ed1f593",
"assets/assets/piano/w60.ogg": "d909b43d4c28119db9ee6d333cfe8e92",
"assets/assets/piano/w61.ogg": "9f0a5135d8e816cb5b7e54b5d5d4a15a",
"assets/assets/piano/w62.ogg": "a8a9809213ef23ab74ca542f50ad87ce",
"assets/assets/piano/w63.ogg": "126aa750eab339f0569a27c17d5ac7f9",
"assets/assets/piano/w64.ogg": "b9489f1e195de9afbb717d244f3779bc",
"assets/assets/piano/w65.ogg": "e563365ebf94166ca54650346336811d",
"assets/assets/piano/w66.ogg": "9fade9a143e0539d686d0cfd31a13394",
"assets/assets/piano/w70.ogg": "8c3b6c61281075c525f2929ce073e1bd",
"assets/assets/piano/w71.ogg": "4242d0cf0256ec7f1b9391457aea7238",
"assets/assets/piano/w72.ogg": "cb93b6e182bc003762784294b8215688",
"assets/assets/piano/w73.ogg": "a50000f735450aad7a80fe4aa5f415be",
"assets/assets/piano/w74.ogg": "ed5177ba1c094e4d33a26d5c38cb46f2",
"assets/assets/piano/w75.ogg": "efaa7c1d05316350b2f0e3cd0cf4a328",
"assets/assets/piano/w76.ogg": "f8ae6c6856ec821eb14df10b843774b1",
"assets/assets/piano/w80.ogg": "836235aaadd9b6fed5273ed0ffa6f103",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "9d026d35a9d8805205ea27454d03890f",
"assets/NOTICES": "1e10c6846b1f167e2612d30ef067e79f",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "e986ebe42ef785b27164c36a9abc7818",
"assets/pubspec.yaml": "cff2b8b35e753f6a6f9711caa605d445",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "66177750aff65a66cb07bb44b8c6422b",
"canvaskit/canvaskit.js.symbols": "48c83a2ce573d9692e8d970e288d75f7",
"canvaskit/canvaskit.wasm": "1f237a213d7370cf95f443d896176460",
"canvaskit/chromium/canvaskit.js": "671c6b4f8fcc199dcc551c7bb125f239",
"canvaskit/chromium/canvaskit.js.symbols": "a012ed99ccba193cf96bb2643003f6fc",
"canvaskit/chromium/canvaskit.wasm": "b1ac05b29c127d86df4bcfbf50dd902a",
"canvaskit/skwasm.js": "694fda5704053957c2594de355805228",
"canvaskit/skwasm.js.symbols": "262f4827a1317abb59d71d6c587a93e2",
"canvaskit/skwasm.wasm": "9f0c0c02b82a910d12ce0543ec130e60",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"CNAME": "e73825213d2edc85b322076bb9ae817d",
"favicon.ico": "6fe03937332501685b0b00a0378d914c",
"favicon.png": "e86f2fc79e379b5897e963c7cbb7ef72",
"flutter.js": "f393d3c16b631f36852323de8e583132",
"flutter_bootstrap.js": "84bc39d6fbabd8c3ab33f4220f6c1680",
"icons/Icon-192.png": "877c90440e112c4f98f6c132f4feff3b",
"icons/Icon-512.png": "a30e4f3d58b8a9d517bd553a043ee87e",
"icons/Icon-maskable-192.png": "877c90440e112c4f98f6c132f4feff3b",
"icons/Icon-maskable-512.png": "a30e4f3d58b8a9d517bd553a043ee87e",
"icons/Icon-squircle-192.png": "c750ffdb986b948ae7d03932b55fbaa6",
"icons/Icon-squircle-512.png": "e86f2fc79e379b5897e963c7cbb7ef72",
"index.html": "3f65c00a48d2314d8e221a0e1a79f00d",
"/": "3f65c00a48d2314d8e221a0e1a79f00d",
"main.dart.js": "43d98ba7318a14f057d23e5d907c6b60",
"manifest.json": "3f3422189d5e38bc484391bc760adca4",
"screenshots/screenshot1_narrow.png": "5bda3ce58fe9183d72f278d707297904",
"screenshots/screenshot1_wide.png": "49cf31a27ec50360da49c21a79b71fbb",
"screenshots/screenshot2_narrow.png": "dfd27ef96521d12c0eabbf66ddfb1daa",
"screenshots/screenshot2_wide.png": "43808c25b4671159ac666010dbfea1c1",
"screenshots/screenshot3_narrow.png": "50bc59af60e55e74b1e319c9de7af214",
"screenshots/screenshot3_wide.png": "d2de2a5c911eabfc50bd0f19d2576e37",
"sitemap.xml": "6b1a9400ffb429fce119c2cf30b45992",
"splash/img/dark-1x.png": "8d2de2836999ae1e94219e511517219a",
"splash/img/dark-2x.png": "4e00295b380c797d22cb4dede0b00d8c",
"splash/img/dark-3x.png": "778792d94b29abc2d494c5de4f65f177",
"splash/img/dark-4x.png": "124e1ca668a82bfaa99f102bc861b3a6",
"splash/img/light-1x.png": "8d2de2836999ae1e94219e511517219a",
"splash/img/light-2x.png": "4e00295b380c797d22cb4dede0b00d8c",
"splash/img/light-3x.png": "778792d94b29abc2d494c5de4f65f177",
"splash/img/light-4x.png": "124e1ca668a82bfaa99f102bc861b3a6",
"version.json": "8f983bc64e4862bbf3ba5b6cf8f94be2"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
