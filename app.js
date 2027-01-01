/* Factuurling - client-side invoice tool. No network requests.
   Staged "Eerlijk huismerk" build. Logic adapted from product/app.js.
   The Pro key hash list is injected by embed_hashes.py (run it once before
   wrapping up; the test verifies the array matches product/app.js). */
(function () {
  'use strict';

  var PRO_HASHES = ["4eb758efd914002973017619e04c70a824e49379749bb62049c03bfd723ef718", "7ce5e6be11a7a668c97714df184759f3df4077e1f244aa79e9d22d490727b0b1", "af53b5909302783aba22d7363a0ac1c11b9e265bced6b68c5047a5f10564d376", "71741741a1fbdc7afcefd27c9f880a114b2ba262c0e689c6ca54f5adb8d07fb6", "b345aacc7519014e51704566d081d1b0598bda65f208f98be6e800490c7d71a0", "06386e2ccede598077cd67270d354e8a38816b4f9c7a7a0e16a3225698053e42", "1da5154d0759b22f5ebd9219ed49f50bbb6f7cf90e56ed8864415101203f1ea9", "f4d74eb618538f8dd7b56a86e7b8489bb9e0e3497c62a149c04d02baafeace64", "bb5cda226379279797e97bad2e04cf07329f805e1889397fcdd578210017338b", "46b2f33456e17a32b7315ed72caa998cff9590aa988cb9e65666fb4a56fefc46", "14dcb6ab6789e3691921a69e09a80502b661e217a534b37f5796faf1a3aec24a", "91d5d5f7e3a7e152b5476c0ec261f77dc8ca02ac6904193bb5feea57360489d5", "ebb368ade275d4156cc17bca2171ef3d1647f5334c081e68a7fdb68e30fdc8aa", "07dc0edcc90342056acdfe94a5a3976eb38aa693c75ed715f2e5136bc8009130", "cbe2e72c0096c4757a558f62a276908925da5a6fd342250a7f54b0073f75c5f9", "92db2a8562c8eecbabf8745df3f0579498760c33cb3f35c84e18bc84af5b9d38", "16f00a0193cdedf3ea816c7cd64d15c14250e648772377121aa37f6dea36a515", "5fc5470ae58a9c1f9c219285054453f91edf76bfa8e1b6cd4e4361a3b1800537", "be587899f8c9ce1793fa273a1b2b71402b621d56384fe895625efd6c1603223b", "c255c850a7505ccb5cad954c0f332b3cf7e3c2c56ff5fdb71c8fb866b45bbff8", "1b3e0eebc954ee901d2988657ce7ecdb9485f4652057d3c8fe74f424fc20d90d", "59e0e5882f8be3f2f21d2dbc30ed5cc3b5a32f357bb1c84b233bf9169952b211", "9bb1eec24f2ece9f48a58cdb2e3e82db12b83bf53d3ed15e434e4697025b54b2", "fe68508cad28251a4fdab51dd852db6306aea1caac3120e74f1f03130e7664b7", "c0b3fc714fde656a1feaf97e6ce54d8b2212ffb66ac49a39eb813f5979f2d3d6", "3d5c01f61b318035a603b82ff2a48d7ec2120d75b0c28a9df10b10be96bb41fc", "9509a2b9691a4a58d8e90188b9ffd0a0684915451b05d08559043208578fba7c", "0e3d6e7a621a6b4f1101d8614b2e77385c016ff23acdc059ebfc527a8010c285", "0a36d6ff280e881a003edb2c8dc68cfd8e00358a9fe8b57db6960d9b4f027e68", "875f539bc5cdeca0ad83b35dfefddc50c4a95d63115c79c6c3030f7f850189b3", "4b0ef46aa64412dd15de09f4b726443514c4ace8deef1d36e5a70708787ce240", "6dc131d242cf6206bad6c5ac93359088ed88f4489cb3ecc498810197828f1141", "3b4afa2534c6aa746a0951d7c656c2fcc5b609c43a37e96ba54720a2f618e936", "e83147edb21014b1bcc518c3b2b959c755632f73faf4bebdc2e2421ee0e6e767", "594b120a596e6afc0a8a8a320bbc48a0f6e0be6104c457664c93eaa206534dcd", "e3ac07b0a2cbb6c83a7db2d6e1d96f725fc5cbed1813f3f68d44588034dbee82", "a832a1a5588d186b6fb38dc9d951721f0bb314e28ec9110094b0df8124cc8510", "612eff82100ef6cb80eedfabb37672799f90d9fe5bc649b15b93a774d506200e", "bed63e9c18af65cfaa164daabfff2df1d5fee23741f9248916e55302d727208a", "7a2da63076285bab9180214b720bae03e6ffd2dacc2556f126f026ffff84ebcc", "1fa8b867d492b7795dcaf85abf2be25c441d45b21c0fe06d74e30037afc304dd", "4b1873400a7af90b5f175e83ebe5e5687c3863c847cb979a4cb6a00ed98caaeb", "ed5ab203a377e1ecf1bbc2b66855ec2c5bd33a02d8427e933db2918b1eb35c9f", "5d1fec05886e9ed29ca2d796baff05360110ef9cd6d9dd3feee47a796d8cd7d8", "cf3c4beb1e2949b9d7e57f9745c64e1bd6ef2344374fbd3db9f4bafa10edc0a3", "90c631a340c047d3758485cb8d52a42c128527f5a804649a224367526c386809", "30fd1583ef2121bd5aaac0227ed9a86e3fd8a67e2f5736cab44f1b2ee874740d", "a96a3aeec41b30c1cf652e5d19961e53fb8b4cef648e6858d8cf46e512c102f5", "31b6e50df41ba15f4bab916dcde2088547495e8dedb7ba16026de8f08770f250", "a27117a63b6ad02d402e7da042595d7ad86557499996bcceaea123fb400f40c0", "17c2ca7e3ca19ec2692cf465146a72fa08a1a42ef68886b2267ba114db511222", "0ca7f934eb7c42895365c8d32d8ddb48b338bcf8b95a61eee98022eeb8c98508", "009a461a97134a55a36fb79d346c29ffdb8f29477761d9037fab55dda6be941d", "5d5c1957c24bc5ef148ee51d737baf498ad3444ed501b3b2ef69c480d0ba6a72", "2018c787c9ecc0254b01d73e1c94a42713059d60f21c7ee88ffae7823b1483f9", "2065377be70f654963458b028818549cf15c7fd65121463c2a462dbc380ab029", "adadc5546bcd9a10eb471f4d40f5a96a88d3f9469f227f79737883244183d9e1", "7a0df2dc51b13e26e884d0a80b559d5f3fb2e952ee4aead861625f42804a6dbb", "3e8739076b13bcd97ffbb8cd6d279b27e551d39f5096844b713ce6a50a5aab8a", "eb90c0ced80515bf68eed5d34c0c46aab41cfd98a5aafbad37568a921012ec86", "66d08ba919b731c21131a1359754b52fda81aa374a9f58ca05e6ee32f9375002", "9d3871a213b20dabf843cd74e6d51a1a1edb5dde262dd4af990c8822bdf8d7c1", "06e477d6393bc1c9409d9b778e63f3067c522e47d921ec0666a1593db24aec7b", "48296e2a52f8f3d69146547f3cf921aea208b5f7ee6fd1bcd6f6d9e25ce9cccb", "6507f1ee1f5d7405e9b687108a84124e54c55a24cf374c67b40c356ece95100f", "56a238733c3408b8ee41dc8ed80e81d29bd78bb87f353751b4e1604a88270b6d", "51931107e5784125573575e3ad5229ec6bc774dab4ca7dc2e43acfa8c21ba966", "c0b5ae75418702ceb3e46eadaddc97bc2db8432cf5d130e70e4f2eee0465ee2f", "52ed9895a346939cdb3fdb64b0829dd08514ff2c709ddee71d0b5165bc5ca4e2", "adcbaf4edb51214c9fb72c523be2784d74fd3a8a6f7edfc499342732a24a4a8b", "c9f5ae50ab7e5d72f86ca36dfbafa9b74b8009d46fc0539f76e6a591ef362163", "fcf84e98591fd464c29823cb1ec787d5de3bdf1c9cd5d34a36b5a03b2e7c3b7b", "c80aae9d8088dd564a4292f15c032f7525f8a4266b7d610e864f4b3253dc0afb", "da8301c2fce51914675a1f4421c2b81fe2e4b66f6cb0980d495f14138c01e9a6", "93b50b4cbe4095b90dd7b23efd3504a0eb42f0dffb0fa7fe23a6d04c511b6591", "5170d916085001bfd2c37a3c29bdfafa1597b5c16935b42c6a784ac40945db82", "0eafc37a9cc55c58a38de4272442d6bb01f4810966f63f737d93e6dff1a4030b", "efd360e78b6f1f159dedf73ebdf0511f91fc4422f4115d521296292d3f092523", "3ed8f6e6f6e3691dd92fb1f201f22b02e3539c2e0354d69442b93c6f5d91165c", "913648f4fe46e545b03c05b122d6e14f5416176841eea0aeaeecac3c932eb02d", "01797fd120aaccbbed6108ac956ef7fc62886e79df7fb6414280f0020ec2e367", "e626f8b3029e49ab6303cc4681a77a9a5eb5ee6bd995da281d2528316c1a1407", "19bd21ca370cc9a2403d539bc9a35f3dc5bc86eeef367bbef0fdcb0fb64902d1", "12ff30cf9629646cb75a11514a294a2457019d41581071db65c375a1714b0592", "0ca6a920a033e2023ce4402ea7e18bbac3da6631444a7d376df6153e25375156", "ffa7902e3aa5bb648debdc299edf71208233d0f7313d3932c8c26b5c6d619918", "81c60570c8d2ac959c251c2e80a41551b2eb0fb98e6f4bd6b69ea0935dcae372", "d160a0ebf00f55575ced0c61b29ce99ddc0131a8bf3025a3e92520ac1d436127", "17552ccedae38bcfdf5abcd8803e66903242a77278a3a31a84679a182ae2092b", "01e4687b7e9d74560b147fe874b174afd6a0b634e88f6864f23a668ebb47defc", "72b692c8b7cd2b57f05df233a256fd594c15416c0a9fa5b22a8988092144610e", "be0a52b58828cc72d469a9a34c17c6c4a905eeececd333f18c7ed498a42c3ab2", "e898dfe603cc80cfc6aa2a89200d3affa45f79990a1e88001e8433ad2dd5c65e", "7bfe06387ab7ed9e45ec6e742c6bf584b74245f04bb9533802c008a1d1d47466", "354047b29a2544e55d9e895fea99c360c91b90e91ee55fb8259cb55fffbf859b", "04b11a17c9f3f58cc9823fe9571d95a6c4f5f0da555c6dded24fa978ede58af9", "a6373dcd9d0eecf6e748ab6482371d19c28aa1b3fcae069b5de2cbbdfdd6fa7e", "64aeab878135740b445394aaf1d6e924a164156775cc20a2960aba6310bc2eb9", "671215eaf14a30e58b0c871250e396cb6c82edb946071200b835350ffe8081f1", "f5dad197dde24d9ba5390e9a56a63ac6c6fe158dca837485fed80a64b9ba8358", "3bb0fc890e80e01b8d22e3f1944b779cc8ac6d0f930bca08413e05cdc481b320", "3f7af4d0e4d7f10463d91f4bed13b7e66250c1d736e883a9110b2f3a04a7143d", "00db63cd07e969d8924b97a040df76fefff4dacc66120564153bc4d3e8d9376e", "23849c4b0cce98607c1fd7640cbf5b89b4ca58982a0c3045f7b21911fd4906d7", "08b93a0d781297c7bf800103498864b9b9289a1dc0a99e9bda50809d642e7df0", "ae9d3ef184bb44fe8044accced2a5a14c078dca29686882be85bb7ead58d2052", "2a5b8f784c69d24a4ec63c4687e641d0096684833a229826f7fc59eb034d30f2", "3a11ed7c059491a252ad1ca2c82db11637b01fd200c4f67da045bc38335a0ce9", "5b8f022dbd1bca67bbf26d53db5cbcc0134625f43fcb30df9a0edf9bb240dc24", "c7d059357de9d9103a4f65b23d2d3f5748ceda393e110fafe61f3e3fc097bcd3", "b95f906fcc133b9e0f1b37a8782b238d673b8b8b95df25145f507d87d54da81c", "afe6d3671d1082a8edaaf46b35f3b1ab70fdd8cec5df8acd9e105d9abb647321", "f185dcbac8b44aeba4dc5eff760cfd8b8ce2cd41b040c48a8756143c3a9e092b", "65d753421e2ebe979467defeb4c1871caed0b03248c38bb1f7fc071c740e5ac5", "974ac77e978689a9a1eb18fb3ccc5a85a1ff3a89963cc25bb7012fa48ac8bc62", "8c453dcd362b40832d97292a3c54c06f1c937c2befe6e9aa59c685ca048d3d1d", "ec5d71186489e85830d657c0161b6c5af479a91a37ce8f681e7d807598d26879", "f11ce259f96e8993bca47a4a89cdace28ed37a525449756877bcf06113230a12", "8c379072f238360317222b2e6254abfa784713799a8118def5828c42eba10d1a", "e2b97bc3f18b53a8815e042817d497845f3fafdd3dbb797ce829c685319cbb57", "cb4d6981fb35e8ea65533c87848ff7f40e8cc5125ee08dd85e0d7cf56510d56a", "fdbebf531b2368a6a9a40fe49d74eb63c90a29dc3075f610c2489f72ec0861c9", "1db7a29152f51441c8636c3c29e8548ef0f8c397dc145dfbd4e55d8a27b269dc", "df1b869a589ad01f900f41c349b369fff8107e3ca608948ddd21490fa1920804", "fea8fe2b79402cdacfd5760c09dde83d0850929110f205e53c044e961cf515fd", "ba33c5202c1970f54632e0360ed2ed1b3ee49feeb227a1207132ea72e902d51b", "16aafab49f64d8c9bc3454ff365a732ae4e1cd2d04035a7ce052d9c3150224ba", "711cf604f5611f6be1c35aa6c344d57e5139a534320d8f791c6fe8caf4a424ef", "461397d5b04a7337f1498b3d00bff757bf31e950b3625f202f3f7af9667470af", "2dbb9969288d5428e80db67a0a2b8b490258df680ac149db9586c3fa266b44e1", "3aec0bca092cf9852d7c76a96c65ab56dda4efa4b37067e412fb264d4c1ff9a8", "8cb86677ec79168f3a325b573c0fdc3df09cd8287f76653d8bedc1e1c03aecaf", "5e3d6cb03d0aed2bb26e8af568b7d69848930ef6c1219d4691f971736164c989", "ffcd13f6e31a50e065449c46cd7ad3e109527a992bec8ba7848e7e70eda8a61f", "49400bcfb3a4813f2cd45655b579d95c0f9752667d24372c5d9d9afe193f0b91", "1147d58b621f2b8ef243352a617b8393df6c43ca46d8c9bfcdcb8f04fbd0e0bd", "88cd190e8af46d13f10ea6dfd04e4f7d867e12d89bf5d75674a047d4130c282f", "f34620cdd6b03ad4547f043852d386cfbb85cbae3f33f1d069e58f5cab99d598", "a07eefb931216fe5a5f89092850203d534255e7b4558d62975f0aff698a7de1b", "7723961f63159199911ab68e253b3a0e1bb3a8e0db3630a1911e74832ea396de", "d7b34397368163d14a2da6cc035075bb49290094b57b77ba7a87553f0d4a9a25", "bc228c14f65b7855e8d4827aaee615df9842dd9e398ca0be2ca0782c3d5140fb", "30a7a6bc58d8323129bf7312b7321d791e9add11983273a83775eb9ffb09a794", "54d8230ecdb12e3e7283089b72f635083b0d84160e5999740293d8f4fa04e17f", "a8f6d5fd0525ba237831dfbe0e8d21cb78cb664bc10563867a01c8142bd93976", "64e0c195bd74b3de00cb54a4b3d9e6926de5e546fca76009ca2e111afbd20e02", "7805ed8fb1412b96f131c18cba66dea293d383f4adbe9c6aa343ce4d32b693c7", "0833fa2bac76a296cd97a3339e097f4cb68bd1c4c8cabd3e181886e80c88d180", "eb6050c593edcced9a16f55c96041030c0db1cddcf609fa6ab4a62286e022650", "d62619b5b988226de2d49ea89f56afe97eb3e4896b671f26b7f005ba63764a69", "9002ce51000b15d236299fcbf5ea8f8d504c5ec2ef011ea135552bf0d6ffee8b", "3df661e3d810e4d6db8905da30753bce01473e364b4c2b7707fb26fcbdb56a71", "6052cc52abdebbadc8346d1d64abfeab54d567d7ae66bba001fa4e0a51f9ab43", "29d1da754302c88edda6097791a1e82bbfbb2a367e1b7eb20862ac70442d2b8b", "e35febc1ec20e24b31a3f51a3330b659818e6a231a2d91a9123ec550786b9323", "5790afd20d746f20edc664f2d2506bb8e47c7c197e02d5ca58010fc8a8bd544d", "47aab1cade32612073993db1bf146f39b0d51d2d99314b27b7276ecb003f1505", "a8b8aa37964ab3a0a91f8a8fb0a88f234da71c0445c2cb422a80997f256e24fe", "a6b97a23b03547c2c5de4130780c7c6dc2436073f27be7637467c4b821b07e5f", "f4c0d19f46941ea304cbe3ba9736d81fa8c5e39ae99fe2249de0d15ec9595779", "ff2b6de53c4fe9ee7b21542361c8d0b8433d011d61a15d4f1e7997746277666d", "e8318a95d53c93627c772ee7921c5bd492eb7852805baf54cb0ce7dddc38a28a", "c5194770122be83b0f0fb703eabe6230f490c704b33bf91a30c28394c572b2d0", "f72510c16b4198785ab7dca211792811d6677582249dc485aa5365cae4d60f42", "5fd62b4ebfde0ce35a4ff3d1796c245a828e65a4d8a3075e6015117a23be5069", "53e082c361dfacece880bb9ed70ebb0073f24c899548c0b92f3c7db7a68f5a43", "21dd3667f192894f6b2efa642778c41ac09cd7fff4855b33ca14e28ebb88afcf", "49ee6bf6670a3d34a1864d42a6bed40eee2cc90adb483b253523aecd52ecf167", "763563f7085e413f74c7f2e97a8b60f3c1738f0128672b6983744b5ae2b8ed8f", "22e4d303cb98ef864535c71f2f833fb3c41110d052a4c48bd550be8afe37fd06", "27b3302cb85f46e23c8206deee607a52eccc9bb714a026ca3979c046ba4369c2", "aa6d7c8eb12b29ec51e9842c4b30aeef0d43dc4728c0ef2c506d51792979dbcd", "25f739207ef421db170c987b1806c4438485b58e12b34652c5b3fe8de439c49a", "b9603d16650d2196c70d238e93002815822f4525f83f6eddc804b7946d7e4f10", "8b68f834e12bd5808fde5f316a6649cc654a9c89d1a2f8f2e83ddd5ad426cfa2", "14089be4283044a9a6d241d63eaab8b92ff22ccda7c1fd49658bc5d95f6f3f0d", "515689fa601fdd595968e72b6dec64e1f54be1ef7d03e548fb46e04ee58bd477", "1b68e81414d8b776f7ad39a3a0f21432f8f969b0752a4da2e4b0a676649b8f22", "045709d0d38227d53f48ce6f4b8d08e37d4980839a96d2bd5c5ee4df58691fb0", "658d8b36d14b8bb6b1cb8c840170aca687771b97042ef034a796fc9bb18ee857", "7e0ceff5a55c4b959f83fff0d414f0bccdd4cd596c427d4229016b33740680e0", "3bb9185a73d5a981a18353217aaea59a561245e995cd5f98ca372ba644454209", "5d9d55e94de142399190ec1827555264a101e81becaaa5fdaadde28e60e634a9", "c6c73770d98f861e96b6a26d643ea7302adabce057e48089901560897595b2c2", "c52d8bad8457d19b7fbea72e4fcb60a2f6e90eadce98935550939f1b30739d55", "a334820708bbf41101b6c654e225467b94614b138b5be4be63a35cfb60b16572", "5b617b7961f628395768a738ab28d3177cb436f7060a84c51b3cc646988dd09f", "de7621ca4770f26acc4a9127368d0a64745b10141493ad3a6b9a8bbc77c6491f", "53ba70e764713016a84c10662b3716991ad9f37f045db2f69b11d6e69b01a3e1", "142d596efb8e5f672030806bb3ea5a2b2749c249f90f495f6425203c00665258", "01dc0f9a07ae919d72768d4eba052c7c0b8c1149bdc40df943483a91aa181e5b", "d0fc5666f455ee58b1f1500bb8a1371fdb872baf7ebeb1796cd8c1575a6c735e", "0ef5bd308ffa02301df99d08648583512f80cd7bfb894c9161d47514c70ec99c", "52380f815de6637934966e8d5832416bff6e22994ee7ea8339f42c59b983bf8c", "05a95cbe486648e013c88c05e77508326e4647eee38d2861b526c0189d2aa442", "b63e2e18fba2b90aea1956989b1274832ac61fe32afc29194afa9dbbd3ed8065", "d474821c63a119347090ead942f0b16b496ba451237bbe4fffdd086b6f8248cc", "5a744df6e6fbf3d00e5af5178a42bf544f15afcb6dcf9e7afb740dda33bf9f3e", "1696903aac1c5da44718fc84dc3fa7c32cbb827c5324ad80d0f364aaa564c608", "9c1165438ab81d66ed092489a11e4b9da1cdeabcc4c5e565fe08f73695a02966"];

  var LS_STATE = 'kf_state_v1';
  var LS_PRO = 'kf_pro_v1';
  var LS_CLIENTS = 'kf_clients_v1';
  var LS_COUNTER = 'kf_counter_v1';

  var DEFAULT_ACCENT = '#173F8A';

  var $ = function (id) { return document.getElementById(id); };
  var isPro = false;

  function todayISO(offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function nextInvoiceNumber() {
    var y = new Date().getFullYear();
    var n = parseInt(localStorage.getItem(LS_COUNTER) || '0', 10) + 1;
    return y + '-' + String(n).padStart(3, '0');
  }

  function defaultNotes() {
    return 'Betaling binnen 14 dagen o.v.v. het factuurnummer.';
  }

  function defaultState() {
    return {
      bizName: '', bizAddress: '', bizEmail: '', bizPhone: '', bizKvk: '', bizBtw: '', bankAccount: '',
      logo: '', accentColor: DEFAULT_ACCENT, template: 'modern', hideBranding: false,
      clientName: '', clientAddress: '', clientEmail: '',
      invNumber: nextInvoiceNumber(), invDate: todayISO(0), dueDate: todayISO(14),
      items: [{ desc: '', qty: 1, price: 0, vat: 0 }],
      notes: defaultNotes()
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(LS_STATE);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') {
          var d = defaultState();
          Object.keys(d).forEach(function (k) { if (s[k] === undefined) s[k] = d[k]; });
          if (!Array.isArray(s.items) || s.items.length === 0) s.items = d.items;
          return s;
        }
      }
    } catch (e) {}
    return defaultState();
  }

  var state = loadState();
  var saveTimer = null;
  function saveState() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) {}
    }, 150);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function money(n) {
    var v = isFinite(n) ? n : 0;
    return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(v);
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    var p = String(iso).split('-');
    if (p.length !== 3) return iso;
    return p[2] + '-' + p[1] + '-' + p[0];
  }

  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  /* ---- contrast helper for the bold template accent ---- */
  function relLuminance(hex) {
    var n = parseInt(String(hex).replace('#', ''), 16);
    function chan(c) {
      var s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    }
    return 0.2126 * chan((n >> 16) & 255) + 0.7152 * chan((n >> 8) & 255) + 0.0722 * chan(n & 255);
  }

  function contrastRatio(a, b) {
    var hi = Math.max(a, b), lo = Math.min(a, b);
    return (hi + 0.05) / (lo + 0.05);
  }

  /* Return #17202A or #FFFFFF, whichever has the higher WCAG contrast ratio
     against the user-selected accent. The accent colour itself is unchanged. */
  function accentInk(hex) {
    var m = /^#?([0-9a-fA-F]{6})$/.exec(String(hex || ''));
    var bg = m ? '#' + m[1] : '#173F8A';
    var l = relLuminance(bg);
    var dark = contrastRatio(l, relLuminance('#17202A'));
    var light = contrastRatio(l, relLuminance('#FFFFFF'));
    return dark > light ? '#17202A' : '#FFFFFF';
  }

  /* ---- form binding ---- */
  var fieldMap = {
    bizName: 'bizName', bizAddress: 'bizAddress', bizEmail: 'bizEmail', bizPhone: 'bizPhone',
    bizKvk: 'bizKvk', bizBtw: 'bizBtw', bankAccount: 'bankAccount',
    clientName: 'clientName', clientAddress: 'clientAddress', clientEmail: 'clientEmail',
    invNumber: 'invNumber', invDate: 'invDate', dueDate: 'dueDate', notes: 'notes'
  };

  var TEMPLATES = ['modern', 'minimal', 'bold', 'classic'];

  function setTemplateUI(value) {
    var v = TEMPLATES.indexOf(value) === -1 ? 'modern' : value;
    var sel = $('invoiceTemplate');
    if (sel && sel.value !== v) sel.value = v;
    var radios = document.querySelectorAll('input[name="invoiceStyle"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].checked = (radios[i].value === v);
    }
  }

  function fillForm() {
    Object.keys(fieldMap).forEach(function (id) {
      var el = $(id); if (!el) return;
      el.value = state[fieldMap[id]] || '';
    });
    if ($('accentColor')) $('accentColor').value = state.accentColor || DEFAULT_ACCENT;
    setTemplateUI(state.template || 'modern');
    if ($('hideBranding')) $('hideBranding').checked = !!state.hideBranding;
    renderItems();
    renderPreview();
  }

  Object.keys(fieldMap).forEach(function (id) {
    var el = $(id);
    if (!el) return;
    el.addEventListener('input', function () {
      state[fieldMap[id]] = el.value;
      clearFieldError(el);
      saveState();
      renderPreview();
    });
  });

  if ($('invoiceTemplate')) {
    $('invoiceTemplate').addEventListener('change', function () {
      state.template = this.value || 'modern';
      setTemplateUI(state.template);
      saveState();
      renderPreview();
    });
  }

  var styleRadios = document.querySelectorAll('input[name="invoiceStyle"]');
  for (var r = 0; r < styleRadios.length; r++) {
    styleRadios[r].addEventListener('change', function () {
      if (!this.checked) return;
      state.template = this.value || 'modern';
      setTemplateUI(state.template);
      saveState();
      renderPreview();
    });
  }

  if ($('accentColor')) {
    $('accentColor').addEventListener('input', function () {
      state.accentColor = this.value;
      saveState(); renderPreview();
    });
  }
  if ($('hideBranding')) {
    $('hideBranding').addEventListener('change', function () {
      state.hideBranding = this.checked;
      saveState(); renderPreview();
    });
  }
  if ($('logoInput')) {
    $('logoInput').addEventListener('change', function () {
      var f = this.files && this.files[0];
      if (!f) return;
      if (f.size > 400 * 1024) { toast('Kies een logo kleiner dan 400 KB.'); this.value = ''; return; }
      var reader = new FileReader();
      reader.onload = function () {
        state.logo = String(reader.result || '');
        saveState(); renderPreview();
      };
      reader.readAsDataURL(f);
    });
  }

  /* ---- items ---- */
  function renderItems() {
    var box = $('items');
    if (!box) return;
    box.innerHTML = '';
    state.items.forEach(function (it, idx) {
      var row = document.createElement('div');
      row.className = 'item';
      row.innerHTML =
        '<div class="f-desc"><label for="item-desc-' + idx + '">Omschrijving</label>' +
        '<input id="item-desc-' + idx + '" data-k="desc" data-label="Omschrijving" value="' + esc(it.desc) + '"></div>' +
        '<div class="f-qty"><label for="item-qty-' + idx + '">Aantal</label>' +
        '<input id="item-qty-' + idx + '" data-k="qty" data-label="Aantal" type="number" min="0" step="0.01" inputmode="decimal" value="' + esc(it.qty) + '"></div>' +
        '<div class="f-price"><label for="item-price-' + idx + '">Prijs (€)</label>' +
        '<input id="item-price-' + idx + '" data-k="price" data-label="Prijs" type="number" min="0" step="0.01" inputmode="decimal" value="' + esc(it.price) + '"></div>' +
        '<div class="f-vat"><label for="item-vat-' + idx + '">Btw %</label><select id="item-vat-' + idx + '" data-k="vat">' +
          '<option value="0"' + (Number(it.vat) === 0 ? ' selected' : '') + '>0</option>' +
          '<option value="9"' + (Number(it.vat) === 9 ? ' selected' : '') + '>9</option>' +
          '<option value="21"' + (Number(it.vat) === 21 ? ' selected' : '') + '>21</option>' +
        '</select></div>' +
        '<div class="item-amount"><span class="item-amount-label">Regelbedrag </span>' +
        '<span class="figure" data-amount>€0,00</span></div>' +
        '<div class="item-actions"><button type="button" class="btn-remove" data-remove>Verwijder regel</button></div>';

      row.querySelectorAll('[data-k]').forEach(function (inp) {
        inp.addEventListener('input', function () {
          var k = inp.getAttribute('data-k');
          var v = inp.value;
          if (k === 'qty' || k === 'price' || k === 'vat') v = Number(v) || 0;
          state.items[idx][k] = v;
          clearFieldError(inp);
          saveState(); renderPreview();
        });
      });
      row.querySelector('[data-remove]').addEventListener('click', function () {
        state.items.splice(idx, 1);
        if (state.items.length === 0) state.items.push({ desc: '', qty: 1, price: 0, vat: 0 });
        saveState(); renderItems(); renderPreview();
      });
      box.appendChild(row);
    });
  }

  if ($('addItemBtn')) {
    $('addItemBtn').addEventListener('click', function () {
      state.items.push({ desc: '', qty: 1, price: 0, vat: 0 });
      saveState(); renderItems(); renderPreview();
    });
  }

  /* ---- field errors ---- */
  function clearFieldError(el) {
    if (!el) return;
    el.classList.remove('is-invalid');
    el.removeAttribute('aria-invalid');
    var err = el.parentNode && el.parentNode.querySelector('.field-error');
    if (err) err.remove();
    var described = el.getAttribute('aria-describedby');
    if (described && described.indexOf('err-') === 0) el.removeAttribute('aria-describedby');
  }

  function markFieldError(el, message) {
    if (!el) return;
    el.classList.add('is-invalid');
    el.setAttribute('aria-invalid', 'true');
    if (el.parentNode && !el.parentNode.querySelector('.field-error')) {
      var id = 'err-' + (el.id || Math.random().toString(36).slice(2, 7));
      var p = document.createElement('p');
      p.className = 'field-error';
      p.id = id;
      p.textContent = message;
      el.parentNode.appendChild(p);
      el.setAttribute('aria-describedby', id);
    }
  }

  function clearAllFieldErrors() {
    var els = document.querySelectorAll('.is-invalid');
    for (var i = 0; i < els.length; i++) clearFieldError(els[i]);
  }

  function fieldProblem() {
    var d = $('invDate');
    if (d) {
      if (d.validity && d.validity.badInput) return { el: d, label: 'Factuurdatum' };
      if (d.value && !/^\d{4}-\d{2}-\d{2}$/.test(d.value)) return { el: d, label: 'Factuurdatum' };
    }
    var inputs = document.querySelectorAll('#items input[data-k="qty"], #items input[data-k="price"]');
    for (var i = 0; i < inputs.length; i++) {
      var inp = inputs[i];
      var label = inp.getAttribute('data-label') || 'Bedrag';
      if (inp.validity && inp.validity.badInput) return { el: inp, label: label };
      if (inp.value !== '' && (!isFinite(Number(inp.value)) || Number(inp.value) < 0)) {
        return { el: inp, label: label };
      }
    }
    return null;
  }

  /* ---- readiness band ---- */
  function hasMeaningfulInput() {
    if ((state.bizName || '').trim() || (state.bizAddress || '').trim()) return true;
    if ((state.clientName || '').trim() || (state.clientAddress || '').trim()) return true;
    if ((state.bizEmail || '').trim() || (state.bizKvk || '').trim()) return true;
    return (state.items || []).some(function (it) {
      return String(it.desc || '').trim() || Number(it.qty) > 1 || Number(it.price) > 0;
    });
  }

  function missingCoreFields() {
    var miss = [];
    if (!(state.bizName || '').trim()) miss.push('bedrijfsnaam');
    if (!(state.clientName || '').trim()) miss.push('klantnaam');
    if (!String(state.invNumber || '').trim()) miss.push('factuurnummer');
    if (!state.invDate) miss.push('factuurdatum');
    var usable = (state.items || []).some(function (it) {
      var q = Number(it.qty), p = Number(it.price);
      return String(it.desc || '').trim().length > 0 && isFinite(q) && q > 0 && isFinite(p) && p >= 0;
    });
    if (!usable) miss.push('factuurregel');
    return miss;
  }

  var lastReadyCode = '';

  function computeReadiness() {
    var problem = fieldProblem();
    if (problem) {
      return {
        code: 'error',
        html: '<strong>Controleer je invoer:</strong> ' + esc(problem.label) + '.',
        plain: 'Controleer je invoer: ' + problem.label + '.',
        el: problem.el
      };
    }
    var miss = missingCoreFields();
    if (miss.length === 0) {
      return {
        code: 'ready',
        html: '<strong>Klaar om te printen</strong> · Controleer zelf je factuurgegevens.',
        plain: 'Klaar om te printen. Controleer zelf je factuurgegevens.'
      };
    }
    if (!hasMeaningfulInput()) {
      return {
        code: 'start',
        html: '<strong>Begin met je gegevens</strong> · Je kunt daarna direct printen of als PDF bewaren.',
        plain: 'Begin met je gegevens. Je kunt daarna direct printen of als PDF bewaren.'
      };
    }
    var shown = miss.slice(0, 2).join(', ');
    var extra = miss.length > 2 ? ' · +' + (miss.length - 2) + ' meer' : '';
    return {
      code: 'needs',
      html: '<strong>Nog aanvullen:</strong> ' + esc(shown) + esc(extra),
      plain: 'Nog aanvullen: ' + miss.join(', ') + (miss.length > 2 ? ', plus ' + (miss.length - 2) + ' meer' : '')
    };
  }

  function updateReadiness(announce) {
    var band = $('readiness');
    if (!band) return;
    var r = computeReadiness();
    band.setAttribute('data-state', r.code);
    var text = $('readyText');
    if (text) text.innerHTML = r.html;
    if (r.code === 'error' && r.el) {
      markFieldError(r.el, 'Fout: controleer ' + (r.el.getAttribute('data-label') || 'dit veld').toLowerCase() + '.');
    }
    if (announce || (lastReadyCode && r.code !== lastReadyCode)) {
      var live = $('readyLive');
      if (live) live.textContent = r.plain;
    }
    lastReadyCode = r.code;
  }

  /* ---- preview note ---- */
  function templateLabel(v) {
    return { modern: 'Modern', minimal: 'Minimalistisch', bold: 'Vet / opvallend', classic: 'Klassiek' }[v] || 'Modern';
  }

  function updatePreviewNote() {
    var note = $('previewNote');
    if (!note) return;
    if (isPro) {
      note.textContent = 'Pro actief · je gekozen logo, accentkleur en stijl gaan mee in print/PDF.';
      return;
    }
    var nonDefault = (state.template || 'modern') !== 'modern' || !!state.logo ||
      String(state.accentColor || DEFAULT_ACCENT).toLowerCase() !== DEFAULT_ACCENT.toLowerCase();
    if (nonDefault) {
      note.textContent = 'Pro-voorbeeld: je gratis print/PDF gebruikt Modern zonder logo en met “Gemaakt met Factuurling”. Met Pro (€19 eenmalig) print je je gekozen stijl.';
    } else {
      note.textContent = 'Gratis print/PDF gebruikt Modern zonder logo en met “Gemaakt met Factuurling”. Met Pro (€19 eenmalig) print je je gekozen logo, accentkleur en stijl.';
    }
  }

  /* ---- preview ---- */
  function renderPreview() {
    var s = state;
    var accent = s.accentColor || DEFAULT_ACCENT;
    var prev = $('invoicePreview');
    if (!prev) return;
    prev.style.setProperty('--accent', accent);
    prev.style.setProperty('--accent-ink', accentInk(accent));
    prev.setAttribute('data-template', s.template || 'modern');

    /* The logo <img> only exists after a real FileReader load (no src-less image). */
    var logo = $('pLogo');
    if (s.logo) {
      if (!logo) {
        var bizBox = prev.querySelector('.inv-biz');
        logo = document.createElement('img');
        logo.id = 'pLogo';
        logo.className = 'logo';
        logo.alt = '';
        if (bizBox) bizBox.insertBefore(logo, bizBox.firstChild);
      }
      if (logo) { logo.src = s.logo; logo.style.display = 'block'; }
    } else if (logo) {
      logo.remove();
    }

    $('pBizName').textContent = s.bizName || 'Jouw bedrijfsnaam';
    $('pBizAddress').textContent = s.bizAddress || '';
    $('pBizKvk').textContent = s.bizKvk ? 'KvK: ' + s.bizKvk : '';
    $('pBizBtw').textContent = s.bizBtw ? 'Btw-id: ' + s.bizBtw : '';
    $('pBizContact').textContent = [s.bizEmail, s.bizPhone].filter(Boolean).join(' · ');

    $('pInvNumber').textContent = s.invNumber || '—';
    $('pInvDate').textContent = fmtDate(s.invDate);
    $('pDueDate').textContent = fmtDate(s.dueDate);

    $('pClientName').textContent = s.clientName || 'Klantnaam';
    $('pClientAddress').textContent = s.clientAddress || '';
    $('pClientEmail').textContent = s.clientEmail || '';

    var subtotal = 0, vatTotal = 0, rows = '';
    var rowsEl = $('pItems');
    (s.items || []).forEach(function (it, idx) {
      var qty = Number(it.qty) || 0;
      var price = Number(it.price) || 0;
      var rate = Number(it.vat) || 0;
      var base = qty * price;
      var vat = base * rate / 100;
      subtotal += base; vatTotal += vat;
      if (!it.desc && !base) return;
      rows += '<tr><td>' + esc(it.desc || '—') + '</td>' +
        '<td class="num">' + esc(qty) + '</td>' +
        '<td class="num">' + money(price) + '</td>' +
        '<td class="num">' + rate + '%</td>' +
        '<td class="num">' + money(base) + '</td></tr>';
    });
    rowsEl.innerHTML = rows || '<tr><td colspan="5" class="muted">Nog geen regels</td></tr>';

    var notes = s.notes || '';
    if (s.bankAccount && notes.indexOf(s.bankAccount) === -1) {
      notes = (notes ? notes + '\n' : '') + 'IBAN: ' + s.bankAccount;
    }
    $('pNotes').textContent = notes;
    $('pSubtotal').textContent = money(subtotal);
    $('pVat').textContent = money(vatTotal);
    $('pTotal').textContent = money(subtotal + vatTotal);

    $('pFooterBiz').textContent = s.bizName || 'Factuurling';
    var hide = isPro && s.hideBranding;
    $('pFooter').classList.toggle('hidden', !!hide);

    updateLineAmounts();
    var running = $('itemsRunningTotal');
    if (running) running.textContent = money(subtotal + vatTotal);

    updatePreviewNote();
    updateReadiness(false);
  }

  function updateLineAmounts() {
    var rows = document.querySelectorAll('#items .item');
    for (var i = 0; i < rows.length; i++) {
      var it = state.items[i];
      var out = rows[i].querySelector('[data-amount]');
      if (!it || !out) continue;
      out.textContent = money((Number(it.qty) || 0) * (Number(it.price) || 0));
    }
  }

  /* ---- mobile on-demand preview ---- */
  function setPreviewOpen(open) {
    var b = document.querySelector('.builder');
    var btn = $('previewToggle');
    var col = $('previewCol');
    if (!b) return;
    b.classList.toggle('preview-open', !!open);
    if (btn) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Verberg voorbeeld' : 'Bekijk voorbeeld';
    }
    if (open) {
      var heading = $('previewTitle');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
      if (col && col.scrollIntoView) col.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  }

  if ($('previewToggle')) {
    $('previewToggle').addEventListener('click', function () {
      var open = document.querySelector('.builder').classList.contains('preview-open');
      setPreviewOpen(!open);
    });
  }
  if ($('previewClose')) {
    $('previewClose').addEventListener('click', function () {
      setPreviewOpen(false);
      var btn = $('previewToggle');
      if (btn && btn.focus) btn.focus();
    });
  }

  /* ---- pro activation ---- */
  function sha256Hex(text) {
    if (window.crypto && crypto.subtle) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, '0');
        }).join('');
      });
    }
    return Promise.resolve(null);
  }

  function checkKey(key, cb) {
    key = String(key || '').trim().toUpperCase();
    if (!/^KF-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(key)) { cb(false); return; }
    sha256Hex(key).then(function (h) {
      cb(!!h && PRO_HASHES.indexOf(h) !== -1);
    }).catch(function () { cb(false); });
  }

  var BUY_HREF = null;
  var BUY_LABEL = null;
  function applyPro(on, key) {
    isPro = !!on;
    document.body.classList.toggle('is-pro', isPro);
    var badge = $('licenseBadge');
    if (badge) badge.hidden = !isPro;
    if ($('proBtn')) $('proBtn').hidden = isPro;
    if ($('proHint')) $('proHint').hidden = isPro;
    var buy = $('buyBtn');
    if (buy) {
      if (BUY_HREF === null) BUY_HREF = buy.getAttribute('href') || '';
      if (BUY_LABEL === null) BUY_LABEL = buy.textContent;
      buy.textContent = isPro ? 'Pro is actief' : BUY_LABEL;
      buy.setAttribute('href', isPro ? '#tool' : BUY_HREF);
    }
    if (isPro && key) {
      try { localStorage.setItem(LS_PRO, key); } catch (e) {}
    }
    if (isPro) renderClientTemplates();
    renderPreview();
  }

  var modalTrigger = null;
  function openModal(trigger) {
    modalTrigger = trigger || document.activeElement;
    $('proModal').classList.add('open');
    if ($('licenseInput')) $('licenseInput').focus();
  }
  function closeModal() {
    $('proModal').classList.remove('open');
    if ($('licenseMsg')) $('licenseMsg').textContent = '';
    if (modalTrigger && modalTrigger.focus) modalTrigger.focus();
  }

  if ($('proBtn')) $('proBtn').addEventListener('click', function () { openModal(this); });
  if ($('openProFromHint')) $('openProFromHint').addEventListener('click', function () { openModal(this); });
  if ($('closeModalBtn')) $('closeModalBtn').addEventListener('click', closeModal);
  if ($('proModal')) {
    $('proModal').addEventListener('click', function (e) { if (e.target === this) closeModal(); });
    $('proModal').addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        var f = this.querySelectorAll('button, input, select, textarea, a[href]');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  if ($('activateBtn')) {
    $('activateBtn').addEventListener('click', function () {
      var key = $('licenseInput').value;
      checkKey(key, function (ok) {
        var msg = $('licenseMsg');
        if (ok) {
          applyPro(true, key.trim().toUpperCase());
          if (msg) msg.textContent = 'Pro is geactiveerd.';
          setTimeout(closeModal, 700);
        } else if (msg) {
          msg.textContent = 'Deze sleutel is ongeldig. Controleer de sleutel of neem contact op.';
        }
      });
    });
  }

  /* ---- client templates (Pro) ---- */
  function getClients() {
    try { return JSON.parse(localStorage.getItem(LS_CLIENTS) || '[]') || []; } catch (e) { return []; }
  }
  function setClients(list) {
    try { localStorage.setItem(LS_CLIENTS, JSON.stringify(list)); } catch (e) {}
  }
  function renderClientTemplates() {
    var sel = $('clientTemplate');
    if (!sel) return;
    var list = getClients();
    sel.innerHTML = '<option value="">— kies —</option>' +
      list.map(function (c, i) { return '<option value="' + i + '">' + esc(c.name || 'Zonder naam') + '</option>'; }).join('');
  }
  if ($('saveClientBtn')) {
    $('saveClientBtn').addEventListener('click', function () {
      if (!isPro) { openModal(this); return; }
      if (!state.clientName && !state.clientAddress) { toast('Vul eerst een klant in.'); return; }
      var list = getClients();
      list = list.filter(function (c) { return c.name !== state.clientName; });
      list.push({ name: state.clientName, address: state.clientAddress, email: state.clientEmail });
      setClients(list);
      renderClientTemplates();
      toast('Klantsjabloon bewaard.');
    });
  }
  if ($('clientTemplate')) {
    $('clientTemplate').addEventListener('change', function () {
      if (!isPro) return;
      var idx = parseInt(this.value, 10);
      if (isNaN(idx)) return;
      var c = getClients()[idx];
      if (!c) return;
      state.clientName = c.name || '';
      state.clientAddress = c.address || '';
      state.clientEmail = c.email || '';
      if ($('clientName')) $('clientName').value = state.clientName;
      if ($('clientAddress')) $('clientAddress').value = state.clientAddress;
      if ($('clientEmail')) $('clientEmail').value = state.clientEmail;
      saveState(); renderPreview();
    });
  }

  /* ---- actions ---- */
  if ($('printBtn')) {
    $('printBtn').addEventListener('click', function () {
      document.body.classList.add('printing');
      window.print();
    });
  }
  window.addEventListener('beforeprint', function () {
    if (!isPro) $('invoicePreview').setAttribute('data-template', 'modern');
  });
  window.addEventListener('afterprint', function () {
    document.body.classList.remove('printing');
    if (!isPro) renderPreview();
  });

  function resetInvoice() {
    var keep = {
      bizName: state.bizName, bizAddress: state.bizAddress, bizEmail: state.bizEmail,
      bizPhone: state.bizPhone, bizKvk: state.bizKvk, bizBtw: state.bizBtw,
      bankAccount: state.bankAccount, logo: state.logo, accentColor: state.accentColor,
      template: state.template, hideBranding: state.hideBranding
    };
    var n = parseInt(localStorage.getItem(LS_COUNTER) || '0', 10) + 1;
    try { localStorage.setItem(LS_COUNTER, String(n)); } catch (e) {}
    var y = new Date().getFullYear();
    state = Object.assign(defaultState(), keep, {
      invNumber: y + '-' + String(n).padStart(3, '0'),
      invDate: todayISO(0), dueDate: todayISO(14),
      items: [{ desc: '', qty: 1, price: 0, vat: 0 }],
      notes: defaultNotes()
    });
    fillForm(); saveState();
    toast('Nieuwe factuur gestart.');
  }

  /* Confirmation dialog shown only when there is meaningful current work. */
  var newTrigger = null;
  function openNewModal(trigger) {
    newTrigger = trigger || null;
    var m = $('newModal');
    if (!m) { resetInvoice(); return; }
    m.classList.add('open');
    if ($('cancelNewBtn')) $('cancelNewBtn').focus();
  }
  function closeNewModal(returnFocus) {
    var m = $('newModal');
    if (m) m.classList.remove('open');
    if (returnFocus && newTrigger && newTrigger.focus) newTrigger.focus();
  }

  if ($('newBtn')) {
    $('newBtn').addEventListener('click', function () {
      if (hasMeaningfulInput()) openNewModal(this);
      else resetInvoice();
    });
  }
  if ($('cancelNewBtn')) {
    $('cancelNewBtn').addEventListener('click', function () { closeNewModal(true); });
  }
  if ($('confirmNewBtn')) {
    $('confirmNewBtn').addEventListener('click', function () {
      closeNewModal(false);
      resetInvoice();
      if ($('newBtn')) $('newBtn').focus();
    });
  }
  if ($('newModal')) {
    $('newModal').addEventListener('click', function (e) { if (e.target === this) closeNewModal(true); });
    $('newModal').addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeNewModal(true); return; }
      if (e.key === 'Tab') {
        var f = this.querySelectorAll('button, input, select, textarea, a[href]');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* announce readiness on field leave, never per keystroke */
  document.addEventListener('focusout', function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('#formPanel')) updateReadiness(true);
  });
  document.addEventListener('change', function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('#formPanel')) updateReadiness(true);
  });

  /* ---- init ---- */
  function init() {
    fillForm();
    if ($('licenseBadge')) $('licenseBadge').hidden = true;

    var params = new URLSearchParams(location.search);
    var urlKey = params.get('pro') || params.get('key');
    var savedKey = null;
    try { savedKey = localStorage.getItem(LS_PRO); } catch (e) {}
    var candidate = urlKey || savedKey;
    if (candidate) {
      checkKey(candidate, function (ok) {
        if (ok) {
          applyPro(true, candidate.trim().toUpperCase());
          if (urlKey) {
            try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
            toast('Pro is geactiveerd op dit apparaat.');
          }
        } else {
          try { localStorage.removeItem(LS_PRO); } catch (e) {}
          applyPro(false);
        }
      });
    } else {
      applyPro(false);
    }
  }
  init();
})();
