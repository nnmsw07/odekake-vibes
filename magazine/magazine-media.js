(function(){
  const HERO_SPOTS = {"spot_004":{"name":"横浜ストロベリーパーク","address":"神奈川県横浜市鶴見区大黒町11-1 横浜火力発電所構内","query":"横浜ストロベリーパーク","placeId":"","photoIndex":2,"useAddress":true},"spot_005":{"name":"のげやま子ども図書館おやこフロア","address":"神奈川県横浜市西区老松町1 横浜市中央図書館1階","query":"のげやま子ども図書館おやこフロア","placeId":"","photoIndex":3,"useAddress":true},"spot_014":{"name":"YUMESAKI GALLERY","address":"神奈川県横浜市西区高島1-2-13 LG YOKOHAMA INNOVATION CENTER 1F","query":"YUMESAKI GALLERY","placeId":"","photoIndex":1,"useAddress":true},"spot_015":{"name":"京急ミュージアム","address":"神奈川県横浜市西区高島1-2-8 京急グループ本社1F","query":"京急ミュージアム","placeId":"","photoIndex":1,"useAddress":true},"spot_016":{"name":"三菱みなとみらい技術館","address":"神奈川県横浜市西区みなとみらい3-3-1 KDX横浜みなとみらいタワー","query":"三菱みなとみらい技術館","placeId":"","photoIndex":1,"useAddress":true},"spot_018":{"name":"ロマンスカーミュージアム","address":"神奈川県海老名市めぐみ町1-3","query":"ロマンスカーミュージアム","placeId":"","photoIndex":null,"useAddress":true},"spot_019":{"name":"カップヌードルミュージアム 横浜","address":"神奈川県横浜市中区新港2-3-4","query":"カップヌードルミュージアム 横浜","placeId":"","photoIndex":3,"useAddress":true},"spot_020":{"name":"アニタッチ みなとみらい","address":"神奈川県横浜市中区新港2-2-1 横浜ワールドポーターズ2F","query":"アニタッチ みなとみらい","placeId":"","photoIndex":null,"useAddress":true},"spot_021":{"name":"はまぎん こども宇宙科学館","address":"神奈川県横浜市磯子区洋光台5-2-1","query":"はまぎん こども宇宙科学館","placeId":"","photoIndex":2,"useAddress":true},"spot_023":{"name":"箱根小涌園ユネッサン","address":"神奈川県足柄下郡箱根町二ノ平1297","query":"箱根小涌園ユネッサン","placeId":"","photoIndex":1,"useAddress":true},"spot_026":{"name":"国立科学博物館","address":"東京都台東区上野公園7-20","query":"国立科学博物館","placeId":"ChIJ8Vuh65yOGGARyj4L5IBFiIk","photoIndex":3,"useAddress":true},"spot_027":{"name":"teamLab Planets TOKYO","address":"東京都江東区豊洲6-1-16","query":"teamLab Planets TOKYO","placeId":"ChIJSeco5wiJGGARItbTS8lQ5G0","photoIndex":0,"useAddress":false},"spot_029":{"name":"スモールワールズ","address":"東京都江東区有明1-3-33 有明物流センター","query":"スモールワールズ","placeId":"","photoIndex":1,"useAddress":true},"spot_031":{"name":"JAL SKY MUSEUM","address":"東京都大田区羽田空港3-5-1 JALメインテナンスセンター1","query":"JAL SKY MUSEUM","placeId":"ChIJ0QY2_sRlGGAR7BJpx4rPOxE","photoIndex":1,"useAddress":false},"spot_034":{"name":"よみうりランド グッジョバ!! FOOD factory","address":"東京都稲城市矢野口4015-1 よみうりランド内","query":"よみうりランド グッジョバ!! FOOD factory","placeId":"","photoIndex":null,"useAddress":true},"spot_035":{"name":"東京おもちゃ美術館","address":"東京都新宿区四谷4-20 四谷ひろば内","query":"東京おもちゃ美術館","placeId":"","photoIndex":1,"useAddress":true},"spot_038":{"name":"西武アグリパーク所沢","address":"埼玉県所沢市北岩岡167-4","query":"西武アグリパーク所沢","placeId":"","photoIndex":0,"useAddress":true},"spot_046":{"name":"長井海の手公園 ソレイユの丘","address":"神奈川県横須賀市長井4丁目地内","query":"長井海の手公園 ソレイユの丘","placeId":"","photoIndex":null,"useAddress":true},"spot_047":{"name":"神奈川県立観音崎公園","address":"神奈川県横須賀市鴨居4丁目","query":"神奈川県立観音崎公園","placeId":"","photoIndex":2,"useAddress":true},"spot_050":{"name":"箱根 彫刻の森美術館","address":"神奈川県足柄下郡箱根町二ノ平1121","query":"箱根 彫刻の森美術館","placeId":"","photoIndex":null,"useAddress":true},"spot_051":{"name":"新江ノ島水族館","address":"神奈川県藤沢市片瀬海岸2-19-1","query":"新江ノ島水族館","placeId":"ChIJr6UTdvlOGGART30L2LcRlmc","photoIndex":0,"useAddress":true},"spot_053":{"name":"横須賀美術館","address":"神奈川県横須賀市鴨居4-1","query":"横須賀美術館","placeId":"","photoIndex":null,"useAddress":true},"spot_062":{"name":"電車とバスの博物館","address":"神奈川県川崎市宮前区宮崎2-10-12","query":"電車とバスの博物館","placeId":"","photoIndex":2,"useAddress":true},"spot_063":{"name":"かわさき宙と緑の科学館","address":"神奈川県川崎市多摩区枡形7-1-2","query":"かわさき宙と緑の科学館","placeId":"","photoIndex":1,"useAddress":true},"spot_064":{"name":"横浜イングリッシュガーデン","address":"神奈川県横浜市西区西平沼町6-1 tvk ecom park","query":"横浜イングリッシュガーデン","placeId":"","photoIndex":2,"useAddress":true},"spot_069":{"name":"東京都水の科学館","address":"東京都江東区有明3-1-8","query":"東京都水の科学館","placeId":"","photoIndex":3,"useAddress":true},"spot_070":{"name":"地下鉄博物館","address":"東京都江戸川区東葛西6-3-1","query":"地下鉄博物館","placeId":"","photoIndex":null,"useAddress":true},"spot_071":{"name":"板橋区立 熱帯環境植物館","address":"東京都板橋区高島平8-29-2","query":"板橋区立 熱帯環境植物館","placeId":"","photoIndex":null,"useAddress":true},"spot_075":{"name":"航空科学博物館","address":"千葉県山武郡芝山町岩山111-3","query":"航空科学博物館","placeId":"","photoIndex":2,"useAddress":true},"spot_078":{"name":"鉄道博物館","address":"埼玉県さいたま市大宮区大成町3-47","query":"鉄道博物館","placeId":"","photoIndex":null,"useAddress":true},"spot_081":{"name":"三溪園","address":"神奈川県横浜市中区本牧三之谷58-1","query":"三溪園","placeId":"","photoIndex":1,"useAddress":true},"spot_084":{"name":"横浜赤レンガ倉庫","address":"神奈川県横浜市中区新港1-1","query":"横浜赤レンガ倉庫","placeId":"","photoIndex":3,"useAddress":true},"spot_085":{"name":"MARINE & WALK YOKOHAMA","address":"神奈川県横浜市中区新港1-3-1","query":"MARINE & WALK YOKOHAMA","placeId":"","photoIndex":1,"useAddress":true},"spot_086":{"name":"横浜ハンマーヘッド","address":"神奈川県横浜市中区新港2-14-1","query":"横浜ハンマーヘッド","placeId":"","photoIndex":1,"useAddress":true},"spot_087":{"name":"横浜ベイクォーター","address":"神奈川県横浜市神奈川区金港町1-10","query":"横浜ベイクォーター","placeId":"","photoIndex":0,"useAddress":true},"spot_088":{"name":"三井アウトレットパーク 横浜ベイサイド","address":"神奈川県横浜市金沢区白帆5-2","query":"三井アウトレットパーク 横浜ベイサイド","placeId":"","photoIndex":4,"useAddress":true},"spot_089":{"name":"湘南 T-SITE","address":"神奈川県藤沢市辻堂元町6-20-1","query":"湘南 T-SITE","placeId":"","photoIndex":5,"useAddress":true},"spot_091":{"name":"代官山 T-SITE","address":"東京都渋谷区猿楽町16-15","query":"代官山 T-SITE","placeId":"","photoIndex":3,"useAddress":true},"spot_094":{"name":"メッツァビレッジ","address":"埼玉県飯能市宮沢327-6 メッツァ","query":"メッツァビレッジ","placeId":"","photoIndex":4,"useAddress":true},"spot_098":{"name":"Think Coffee Japan 神田錦町","address":"東京都千代田区神田錦町2-9-15 神田SDGsコネクション1F-2F","query":"Think Coffee Japan 神田錦町","placeId":"ChIJKV27XcWNGGARUMPjYkQlDlQ","photoIndex":0,"useAddress":true},"spot_100":{"name":"CULAFUL（キュラフル）","address":"東京都港区海岸1-10-45 アトレ竹芝 シアター棟2F","query":"CULAFUL（キュラフル）","placeId":"","photoIndex":null,"useAddress":true},"spot_101":{"name":"横浜美術館","address":"神奈川県横浜市西区みなとみらい3-4-1","query":"横浜美術館","placeId":"","photoIndex":3,"useAddress":true},"spot_103":{"name":"山下公園","address":"神奈川県横浜市中区山下町279","query":"山下公園","placeId":"","photoIndex":1,"useAddress":true},"spot_106":{"name":"リビエラ逗子マリーナ","address":"神奈川県逗子市小坪5-23-9","query":"リビエラ逗子マリーナ","placeId":"ChIJT-vXGW5GGGARz4UQz4J8iVI","photoIndex":3,"useAddress":false},"spot_108":{"name":"新横浜ラーメン博物館","address":"神奈川県横浜市港北区新横浜2-14-21","query":"新横浜ラーメン博物館","placeId":"","photoIndex":null,"useAddress":true},"spot_109":{"name":"すみだ水族館","address":"東京都墨田区押上1-1-2 東京スカイツリータウン・ソラマチ5F・6F","query":"すみだ水族館","placeId":"","photoIndex":0,"useAddress":true},"spot_110":{"name":"マクセル アクアパーク品川","address":"東京都港区高輪4-10-30 品川プリンスホテル内","query":"マクセル アクアパーク品川","placeId":"ChIJC1aZZFeKGGARGLX8IHTOn-c","photoIndex":2,"useAddress":true},"spot_113":{"name":"SHIBUYA SKY","address":"東京都渋谷区渋谷2-24-12 渋谷スクランブルスクエア","query":"SHIBUYA SKY","placeId":"ChIJ4Rr2JWiLGGARcyRSHuZ-9G8","photoIndex":0,"useAddress":true},"spot_115":{"name":"国営昭和記念公園","address":"東京都立川市緑町3173","query":"国営昭和記念公園","placeId":"ChIJC9RL4azhGGAREzW1g7ZN2tc","photoIndex":1,"useAddress":true},"spot_117":{"name":"東京都庭園美術館","address":"東京都港区白金台5-21-9","query":"東京都庭園美術館","placeId":"","photoIndex":5,"useAddress":true},"spot_118":{"name":"清澄庭園","address":"東京都江東区清澄3-3-9","query":"清澄庭園","placeId":"","photoIndex":null,"useAddress":true},"spot_120":{"name":"成田ゆめ牧場","address":"千葉県成田市名木730-3","query":"成田ゆめ牧場","placeId":"ChIJxX6CI3pfImARXOmVd4d8ne0","photoIndex":null,"useAddress":true},"spot_125":{"name":"井の頭自然文化園","address":"東京都武蔵野市御殿山1-17-6","query":"井の頭自然文化園","placeId":"ChIJLRZy90ruGGAR7AqksIECQr8","photoIndex":1,"useAddress":true},"spot_130":{"name":"PLAY! PARK ERIC CARLE","address":"東京都世田谷区玉川2-21-1 二子玉川ライズ・ショッピングセンター タウンフロント8F","query":"PLAY! PARK ERIC CARLE","placeId":"ChIJTX8Zq5P1GGAR_jXhPuiKVE4","photoIndex":3,"useAddress":false},"spot_131":{"name":"市原ぞうの国","address":"千葉県市原市山小川937","query":"市原ぞうの国","placeId":"ChIJPxPwOzWlImARRAE47UTdS1I","photoIndex":1,"useAddress":true},"spot_136":{"name":"チームラボボーダレス","address":"東京都港区麻布台1-2-4 麻布台ヒルズ ガーデンプラザB B1","query":"チームラボボーダレス","placeId":"ChIJQ5Sa1PqJGGARUSaNKKOrMVg","photoIndex":4,"useAddress":true},"spot_137":{"name":"東京ミッドタウン","address":"東京都港区赤坂9-7-1","query":"東京ミッドタウン","placeId":"","photoIndex":null,"useAddress":true},"spot_139":{"name":"南町田グランベリーパーク","address":"東京都町田市鶴間3-4-1","query":"南町田グランベリーパーク","placeId":"","photoIndex":null,"useAddress":true},"spot_151":{"name":"アートアクアリウム美術館 GINZA","address":"東京都中央区銀座4-6-16 銀座三越 新館8F","query":"アートアクアリウム美術館 GINZA","placeId":"","photoIndex":1,"useAddress":true},"spot_152":{"name":"国立新美術館","address":"東京都港区六本木7-22-2","query":"国立新美術館","placeId":"","photoIndex":1,"useAddress":true},"spot_153":{"name":"21_21 DESIGN SIGHT","address":"東京都港区赤坂9-7-6 東京ミッドタウン ミッドタウン・ガーデン","query":"21_21 DESIGN SIGHT","placeId":"","photoIndex":null,"useAddress":true},"spot_155":{"name":"崎陽軒 横浜工場見学","address":"神奈川県横浜市都筑区川向町675-1","query":"崎陽軒 横浜工場見学","placeId":"","photoIndex":5,"useAddress":true},"spot_156":{"name":"味の素KK 川崎工場","address":"神奈川県川崎市川崎区鈴木町3-4","query":"味の素KK 川崎工場","placeId":"","photoIndex":5,"useAddress":true},"spot_157":{"name":"グリコピア・イースト","address":"埼玉県北本市中丸9-55","query":"グリコピア・イースト","placeId":"","photoIndex":3,"useAddress":true},"spot_160":{"name":"三井アウトレットパーク 木更津","address":"千葉県木更津市金田東3-1-1","query":"三井アウトレットパーク 木更津","placeId":"","photoIndex":null,"useAddress":true},"spot_163":{"name":"YOKOSUKA軍港めぐり","address":"神奈川県横須賀市本町2-1-12","query":"YOKOSUKA軍港めぐり","placeId":"","photoIndex":null,"useAddress":true},"spot_168":{"name":"魔法の文学館","address":"東京都江戸川区南葛西7-3-1 なぎさ公園内","query":"魔法の文学館","placeId":"ChIJ4aSHsn59GGARfY2L2mxW6qw","photoIndex":4,"useAddress":true},"spot_169":{"name":"The Library Lounge","address":"東京都品川区東品川2-3-15 ANAホリデイ・イン東京ベイ 1階","query":"The Library Lounge","placeId":"ChIJuR86swiLGGARsJRp51dRDvk","photoIndex":null,"useAddress":true},"spot_171":{"name":"渋谷区ふれあい植物センター","address":"東京都渋谷区東2-25-37","query":"渋谷区ふれあい植物センター","placeId":"ChIJnRJnNUOLGGARI8rzGiPxTb0","photoIndex":null,"useAddress":true},"spot_174":{"name":"RÊVE DES LUMIÈRES","address":"東京都江東区有明3-3-8 東京ドリームパーク 8F EX STUDIO8","query":"RÊVE DES LUMIÈRES","placeId":"ChIJveS7HwCJGGAReHlxW413Gxg","photoIndex":3,"useAddress":true},"spot_178":{"name":"高輪ゲートウェイシティ","address":"東京都港区高輪2-21-2","query":"高輪ゲートウェイシティ","placeId":"","photoIndex":0,"useAddress":true},"spot_206":{"name":"Mulabo!","address":"神奈川県横浜市西区みなとみらい4-3-8 村田製作所 みなとみらいイノベーションセンター1・2F","query":"Mulabo!","placeId":"ChIJUXuLqKtdGGAR28wlWtfc8Wo","photoIndex":0,"useAddress":false},"spot_212":{"name":"箱根小涌園 天悠","address":"神奈川県足柄下郡箱根町二ノ平1297","query":"箱根小涌園 天悠","placeId":"","photoIndex":5,"useAddress":true},"spot_213":{"name":"箱根・芦ノ湖 はなをり","address":"神奈川県足柄下郡箱根町元箱根桃源台160","query":"箱根・芦ノ湖 はなをり","placeId":"ChIJz7WQw9meGWAR8_Ijv9AMs4Q","photoIndex":2,"useAddress":true},"spot_214":{"name":"富士屋ホテル","address":"神奈川県足柄下郡箱根町宮ノ下359","query":"富士屋ホテル","placeId":"","photoIndex":0,"useAddress":true},"spot_217":{"name":"箱根ホテル小涌園","address":"神奈川県足柄下郡箱根町二ノ平1297","query":"箱根ホテル小涌園","placeId":"","photoIndex":0,"useAddress":true},"spot_219":{"name":"Restaurant & Bar LARBOARD｜インターコンチネンタル横浜Pier 8","address":"神奈川県横浜市中区新港2-14-1","query":"Restaurant & Bar LARBOARD InterContinental Yokohama Pier 8","placeId":"","photoIndex":1,"useAddress":true},"spot_233":{"name":"THE FARM","address":"千葉県香取市西田部1309-29","query":"THE FARM","placeId":"","photoIndex":null,"useAddress":true},"spot_234":{"name":"ホテル椿山荘東京","address":"東京都文京区関口2-10-8","query":"ホテル椿山荘東京","placeId":"","photoIndex":5,"useAddress":true},"spot_242":{"name":"歌舞伎座","address":"東京都中央区銀座4-12-15","query":"歌舞伎座","placeId":"","photoIndex":5,"useAddress":true},"spot_245":{"name":"KAAT 神奈川芸術劇場","address":"神奈川県横浜市中区山下町281","query":"KAAT 神奈川芸術劇場","placeId":"","photoIndex":null,"useAddress":true},"spot_246":{"name":"Artbar Tokyo 横浜元町","address":"神奈川県横浜市中区元町1-27-2 エンセント横濱元町ビル2F","query":"Artbar Tokyo 横浜元町","placeId":"","photoIndex":null,"useAddress":true},"spot_249":{"name":"うづまこ陶芸教室","address":"東京都港区芝3-29-11 シミズハウス1F","query":"うづまこ陶芸教室","placeId":"ChIJUWLjbrqLGGARlLf1_5b1xdY","photoIndex":4,"useAddress":false},"spot_252":{"name":"金継ぎ教室つぐつぐ 浅草店","address":"東京都台東区雷門1-1-2 1F","query":"金継ぎ教室つぐつぐ 浅草店","placeId":"","photoIndex":5,"useAddress":true},"spot_253":{"name":"椎名切子 SHOP & FACTORY（GLASS-LAB）","address":"東京都江東区平野1-13-11","query":"GLASS-LAB 清澄白河","placeId":"ChIJFeML4xaJGGAR9qblCXuLpCc","photoIndex":2,"useAddress":false},"spot_254":{"name":"元祖食品サンプル屋 合羽橋店","address":"東京都台東区西浅草3-7-6","query":"元祖食品サンプル屋 合羽橋店","placeId":"","photoIndex":2,"useAddress":true},"spot_255":{"name":"Atelier ann 浅草","address":"東京都台東区浅草2-32-10 山崎ビル101","query":"Atelier ann 浅草","placeId":"ChIJ-UvoWx-PGGAR-0_-mg948ck","photoIndex":2,"useAddress":false},"spot_257":{"name":"THE WHARF HOUSE YAMASHITA KOEN","address":"神奈川県横浜市中区山下町279","query":"THE WHARF HOUSE YAMASHITA KOEN","placeId":"","photoIndex":0,"useAddress":true},"spot_258":{"name":"100本のスプーン あざみ野ガーデンズ","address":"神奈川県横浜市青葉区大場町704-60 あざみ野ガーデンズ内","query":"100本のスプーン あざみ野ガーデンズ","placeId":"ChIJ2aflHWf3GGAR-0VJssMRztw","photoIndex":null,"useAddress":true},"spot_259":{"name":"bills 横浜赤レンガ倉庫","address":"神奈川県横浜市中区新港1-1-2 横浜赤レンガ倉庫2号館1F","query":"bills 横浜赤レンガ倉庫","placeId":"ChIJacxNgvhcGGARXKShpXdikgU","photoIndex":null,"useAddress":true},"spot_260":{"name":"Pie Holic","address":"神奈川県横浜市中区新港1-3-1 MARINE & WALK YOKOHAMA内","query":"Pie Holic","placeId":"ChIJE49iqFdcGGARnzjldry9nzY","photoIndex":5,"useAddress":true},"spot_261":{"name":"アロハテーブル 横浜ベイクォーター","address":"神奈川県横浜市神奈川区金港町1-10 横浜ベイクォーター4F","query":"アロハテーブル 横浜ベイクォーター","placeId":"ChIJgXaR8BRcGGARMj3Y_X8zYJ0","photoIndex":null,"useAddress":true},"spot_262":{"name":"100本のスプーン FUTAKOTAMAGAWA","address":"東京都世田谷区玉川1-14-1 二子玉川ライズ S.C. テラスマーケット2F","query":"100本のスプーン FUTAKOTAMAGAWA","placeId":"","photoIndex":4,"useAddress":true},"spot_263":{"name":"100本のスプーン 東京都現代美術館内","address":"東京都江東区三好4-1-1 東京都現代美術館内 B1F","query":"100本のスプーン 東京都現代美術館内","placeId":"","photoIndex":0,"useAddress":true},"spot_264":{"name":"100本のスプーン TACHIKAWA","address":"東京都立川市緑町3-1 GREEN SPRINGS 2F","query":"100本のスプーン TACHIKAWA","placeId":"ChIJA1_KIxXhGGARh38s3ANoMJ4","photoIndex":4,"useAddress":true},"spot_265":{"name":"100本のスプーン TOYOSU","address":"東京都江東区豊洲2-2-1 アーバンドック ららぽーと豊洲3 1F","query":"100本のスプーン TOYOSU","placeId":"","photoIndex":3,"useAddress":true},"spot_268":{"name":"T.Y.HARBOR","address":"東京都品川区東品川2-1-3","query":"T.Y.HARBOR","placeId":"","photoIndex":5,"useAddress":true},"spot_269":{"name":"RIDE","address":"東京都品川区東品川2-2-24 天王洲セントラルタワー キャナルガーデン1F","query":"RIDE","placeId":"ChIJDWmH0ZKLGGARs6JrOhmYgT4","photoIndex":null,"useAddress":true},"spot_285":{"name":"レゴランド・ディスカバリー・センター東京","address":"東京都港区台場1-6-1 デックス東京ビーチ アイランドモール3F","query":"レゴランド・ディスカバリー・センター東京","placeId":"","photoIndex":null,"useAddress":true},"spot_286":{"name":"日本科学未来館","address":"東京都江東区青海2-3-6","query":"日本科学未来館","placeId":"","photoIndex":null,"useAddress":true},"spot_287":{"name":"chano-ma 横浜","address":"神奈川県横浜市中区新港1-1-2 横浜赤レンガ倉庫2号館3F","query":"chano-ma 横浜","placeId":"","photoIndex":0,"useAddress":true},"spot_288":{"name":"chano-ma 二子玉川","address":"東京都世田谷区玉川2-21-1 二子玉川ライズショッピングセンター7F","query":"chano-ma 二子玉川","placeId":"","photoIndex":2,"useAddress":true},"spot_290":{"name":"和カフェyusoshi chano-ma 上野","address":"東京都台東区上野6-15-1 上野マルイ9F","query":"和カフェyusoshi chano-ma 上野","placeId":"","photoIndex":0,"useAddress":true},"spot_292":{"name":"べるべるパーク新宿本店","address":"東京都新宿区歌舞伎町1-3-16 パセラリゾーツ新宿本店1F","query":"べるべるパーク新宿本店","placeId":"","photoIndex":5,"useAddress":true},"spot_293":{"name":"べるべるパーク渋谷店","address":"東京都渋谷区神南1-22-9 パセラリゾーツ渋谷店2F","query":"べるべるパーク渋谷店","placeId":"","photoIndex":0,"useAddress":true},"spot_294":{"name":"べるべるパーク池袋本店","address":"東京都豊島区西池袋1-21-9 パセラリゾーツ池袋本店7F","query":"べるべるパーク池袋本店","placeId":"","photoIndex":2,"useAddress":true},"spot_295":{"name":"べるべるパーク横浜関内店","address":"神奈川県横浜市中区末広町3-95 パセラリゾーツ横浜関内店2F","query":"べるべるパーク横浜関内店","placeId":"","photoIndex":3,"useAddress":true},"spot_296":{"name":"coしぶや（渋谷区子育てネウボラ）","address":"東京都渋谷区宇田川町5-6 渋谷区子育てネウボラ2-3F","query":"coしぶや 渋谷区子育てネウボラ","placeId":"","photoIndex":null,"useAddress":true},"spot_297":{"name":"latte chano-mama","address":"東京都新宿区新宿3-14-1 伊勢丹新宿店本館6F","query":"latte chano-mama 伊勢丹新宿","placeId":"","photoIndex":0,"useAddress":true},"spot_298":{"name":"京王あそびの森 HUGHUG〈ハグハグ〉","address":"東京都日野市程久保3-36-60","query":"京王あそびの森 HUGHUG","placeId":"","photoIndex":5,"useAddress":true},"spot_299":{"name":"ギャラクシティ","address":"東京都足立区栗原1-3-1","query":"ギャラクシティ 足立区","placeId":"","photoIndex":3,"useAddress":true},"spot_300":{"name":"新宿御苑","address":"東京都新宿区内藤町11","query":"新宿御苑","placeId":"","photoIndex":2,"useAddress":true},"spot_302":{"name":"スターバックス コーヒー 横浜海の公園店","address":"神奈川県横浜市金沢区海の公園10","query":"スターバックス コーヒー 横浜海の公園店","placeId":"","photoIndex":0,"useAddress":true},"spot_303":{"name":"THE SUNSET OF MARS -火星旅行- 横浜","address":"神奈川県横浜市西区みなとみらい4-3-1 横浜PLOT48","query":"THE SUNSET OF MARS 横浜","placeId":"","photoIndex":3,"useAddress":true},"spot_304":{"name":"神奈川県立近代美術館 葉山","address":"神奈川県三浦郡葉山町一色2208-1","query":"神奈川県立近代美術館 葉山","placeId":"","photoIndex":1,"useAddress":true},"spot_307":{"name":"ロビーラウンジ／ウェスティンホテル横浜","address":"神奈川県横浜市西区みなとみらい4-2-8","query":"ウェスティンホテル横浜 ロビーラウンジ","placeId":"","photoIndex":0,"useAddress":true},"spot_308":{"name":"ソマーハウス／横浜ベイホテル東急","address":"神奈川県横浜市西区みなとみらい2-3-7","query":"ソマーハウス 横浜ベイホテル東急","placeId":"","photoIndex":5,"useAddress":true},"spot_309":{"name":"ラウンジ＆バー「マリンブルー」","address":"神奈川県横浜市西区みなとみらい1-1-1","query":"マリンブルー ヨコハマ グランド インターコンチネンタル","placeId":"","photoIndex":0,"useAddress":true},"spot_310":{"name":"The Union Bar & Lounge","address":"神奈川県横浜市中区山下町280-2","query":"The Union Bar & Lounge Hyatt Regency Yokohama","placeId":"","photoIndex":0,"useAddress":true},"spot_311":{"name":"THE KAHALA Lounge","address":"神奈川県横浜市西区みなとみらい1-1-3","query":"THE KAHALA Lounge 横浜","placeId":"","photoIndex":1,"useAddress":true},"spot_312":{"name":"ロビーラウンジ ラ・テラス","address":"神奈川県横浜市中区山下町10","query":"ホテルニューグランド ラ・テラス","placeId":"","photoIndex":3,"useAddress":true},"spot_313":{"name":"中国料理「カリュウ」飲茶アフタヌーンティー","address":"神奈川県横浜市西区みなとみらい1-1-1 31F","query":"中国料理 カリュウ 飲茶アフタヌーンティー","placeId":"","photoIndex":0,"useAddress":true},"spot_314":{"name":"ガーデンラウンジ／ホテルニューオータニ（東京）","address":"東京都千代田区紀尾井町4-1","query":"ホテルニューオータニ ガーデンラウンジ","placeId":"","photoIndex":0,"useAddress":true},"spot_318":{"name":"日本文化体験 庵an東京","address":"東京都千代田区鍛冶町2-2-9 第2登栄ビル3階","query":"日本文化体験 庵an東京","placeId":"","photoIndex":null,"useAddress":true},"spot_319":{"name":"浅草相撲部屋","address":"東京都台東区浅草2-10-12 1F","query":"浅草相撲部屋 Asakusa Sumo Club","placeId":"","photoIndex":5,"useAddress":true},"spot_320":{"name":"YAE Kimono Rental Asakusa Tokyo","address":"東京都台東区花川戸1-2-6 中傳ビル3F","query":"YAE Kimono Rental Asakusa Tokyo","placeId":"ChIJebd1t8COGGARJNPXSVudWiw","photoIndex":0,"useAddress":false},"spot_321":{"name":"富士山木のおもちゃ美術館","address":"静岡県御殿場市印野1388-1","query":"富士山木のおもちゃ美術館","placeId":"","photoIndex":null,"useAddress":true},"spot_336":{"name":"café TEIEN","address":"東京都港区白金台5-21-9 東京都庭園美術館内","query":"café TEIEN","placeId":"ChIJRcHlp2GLGGARmGab9YzR3m4","photoIndex":3,"useAddress":false},"spot_347":{"name":"OGAWA COFFEE LABORATORY 高輪","address":"東京都港区高輪2-22-1 NEWoMan TAKANAWA MIMURE 2F","query":"OGAWA COFFEE LABORATORY 高輪","placeId":"","photoIndex":5,"useAddress":true},"spot_368":{"name":"ちいさな硝子の本の博物館","address":"東京都墨田区吾妻橋1-19-8 矢崎ビル1F","query":"ちいさな硝子の本の博物館","placeId":"","photoIndex":2,"useAddress":true},"spot_391":{"name":"つくばエキスポセンター","address":"茨城県つくば市吾妻2-9","query":"つくばエキスポセンター","placeId":"","photoIndex":4,"useAddress":true},"spot_396":{"name":"那須どうぶつ王国","address":"栃木県那須郡那須町大島1042-1","query":"那須どうぶつ王国","placeId":"","photoIndex":3,"useAddress":true},"spot_399":{"name":"大谷資料館","address":"栃木県宇都宮市大谷町909","query":"大谷資料館","placeId":"","photoIndex":1,"useAddress":true},"spot_408":{"name":"こんにゃくパーク","address":"群馬県甘楽郡甘楽町小幡204-1","query":"こんにゃくパーク","placeId":"","photoIndex":4,"useAddress":true},"spot_410":{"name":"めんたいパーク群馬","address":"群馬県甘楽郡甘楽町金井676-2","query":"めんたいパーク群馬","placeId":"","photoIndex":3,"useAddress":true},"spot_416":{"name":"河口湖 音楽と森の美術館","address":"山梨県南都留郡富士河口湖町河口3077-20","query":"河口湖 音楽と森の美術館","placeId":"","photoIndex":null,"useAddress":true},"spot_418":{"name":"桔梗信玄餅工場テーマパーク","address":"山梨県笛吹市一宮町坪井1928","query":"桔梗信玄餅工場テーマパーク","placeId":"","photoIndex":1,"useAddress":true},"spot_420":{"name":"伊豆シャボテン動物公園","address":"静岡県伊東市富戸1317-13","query":"伊豆シャボテン動物公園","placeId":"","photoIndex":1,"useAddress":true},"spot_428":{"name":"掛川花鳥園","address":"静岡県掛川市南西郷1517","query":"掛川花鳥園","placeId":"","photoIndex":null,"useAddress":true},"spot_432":{"name":"ETOWA KASAMA","address":"茨城県笠間市上郷2775-7","query":"ETOWA KASAMA","placeId":"ChIJtzzkDZcbImARNIlZ4rMwRq0","photoIndex":0,"useAddress":false},"spot_433":{"name":"PICA Fujiyama","address":"山梨県南都留郡富士河口湖町船津6662-10","query":"PICA Fujiyama","placeId":"","photoIndex":9,"useAddress":true},"spot_434":{"name":"THE BAMBOO FOREST","address":"千葉県市原市山小川790","query":"THE BAMBOO FOREST 市原","placeId":"ChIJO1fX2tOlImARTjNk2-1c_o8","photoIndex":0,"useAddress":false},"spot_435":{"name":"泊まれる公園 INN THE PARK 沼津","address":"静岡県沼津市足高220-4","query":"INN THE PARK 沼津","placeId":"","photoIndex":9,"useAddress":true},"spot_436":{"name":"日本民藝館","address":"東京都目黒区駒場4-3-33","query":"日本民藝館","placeId":"","photoIndex":1,"useAddress":true},"spot_437":{"name":"D&DEPARTMENT TOKYO","address":"東京都世田谷区奥沢8-3-2 田園マンション2F","query":"D&DEPARTMENT TOKYO","placeId":"","photoIndex":6,"useAddress":true},"spot_438":{"name":"釜浅商店 合羽橋店","address":"東京都台東区松が谷2-24-1","query":"釜浅商店 合羽橋店","placeId":"","photoIndex":1,"useAddress":true},"spot_439":{"name":"益子陶芸美術館","address":"栃木県芳賀郡益子町大字益子3021","query":"益子陶芸美術館","placeId":"","photoIndex":0,"useAddress":true},"spot_441":{"name":"スヌーピーミュージアム","address":"東京都町田市鶴間3-1-4","query":"スヌーピーミュージアム 南町田","placeId":"ChIJ037Z0J2LGGARzmA8OgdED3w","photoIndex":7,"useAddress":false},"spot_443":{"name":"CanCam NIGHT POOL／東京プリンスホテル","address":"東京都港区芝公園3-3-1","query":"東京プリンスホテル ガーデンプール","placeId":"","photoIndex":7,"useAddress":true},"spot_444":{"name":"サユリワールド","address":"千葉県市原市山小川771","query":"サユリワールド 市原","placeId":"","photoIndex":0,"useAddress":true},"spot_446":{"name":"MoN Takanawa: The Museum of Narratives","address":"東京都港区三田3-16-1（TAKANAWA GATEWAY CITY内）","query":"MoN Takanawa","placeId":"","photoIndex":7,"useAddress":true},"spot_447":{"name":"ヒルトン東京 2026年ビアガーデン","address":"東京都新宿区西新宿6-6-2","query":"ヒルトン東京","placeId":"","photoIndex":1,"useAddress":true},"spot_448":{"name":"THE OAK DOOR／グランド ハイアット 東京","address":"東京都港区六本木6-10-3 グランド ハイアット 東京6F","query":"THE OAK DOOR Grand Hyatt Tokyo","placeId":"ChIJKf3d-3aLGGAR1zL6Rw3pDCQ","photoIndex":5,"useAddress":false},"spot_449":{"name":"海の見えるビアガーデン「はまビア！」","address":"神奈川県横浜市西区みなとみらい1-1-1","query":"ヨコハマ グランド インターコンチネンタル","placeId":"ChIJpf4-TltcGGARDViYb-z1wbc","photoIndex":8,"useAddress":true},"spot_450":{"name":"サンシャイン水族館","address":"東京都豊島区東池袋3-1 サンシャインシティ ワールドインポートマートビル屋上","query":"サンシャイン水族館","placeId":"","photoIndex":null,"useAddress":true},"spot_451":{"name":"サンシャイン60展望台 てんぼうパーク","address":"東京都豊島区東池袋3-1 サンシャインシティ サンシャイン60ビル60F","query":"サンシャイン60展望台 てんぼうパーク","placeId":"","photoIndex":null,"useAddress":true},"spot_452":{"name":"THERMAL SPA S.WAVE／大磯プリンスホテル","address":"神奈川県中郡大磯町国府本郷546","query":"大磯プリンスホテル THERMAL SPA S.WAVE","placeId":"","photoIndex":null,"useAddress":true},"spot_453":{"name":"ANAインターコンチネンタルホテル東京 デイユース","address":"東京都港区赤坂1-12-33","query":"ANAインターコンチネンタルホテル東京","placeId":"","photoIndex":2,"useAddress":true},"spot_454":{"name":"24/7 restaurant","address":"神奈川県横浜市西区みなとみらい2-3-8 みなとみらい東急スクエア③ 3F","query":"24/7 restaurant みなとみらい","placeId":"","photoIndex":null,"useAddress":true},"spot_455":{"name":"pignic cafe 横浜店","address":"神奈川県横浜市中区山下町109-5","query":"pignic cafe 横浜店","placeId":"","photoIndex":8,"useAddress":true},"spot_456":{"name":"横浜みなとみらい 万葉倶楽部","address":"神奈川県横浜市中区新港2-7-1","query":"横浜みなとみらい 万葉倶楽部","placeId":"","photoIndex":4,"useAddress":true},"spot_457":{"name":"アロハテーブル コレットマーレみなとみらい","address":"神奈川県横浜市中区桜木町1-1-7 コレットマーレ1F","query":"アロハテーブル コレットマーレみなとみらい","placeId":"","photoIndex":null,"useAddress":true},"spot_458":{"name":"津久井浜観光農園","address":"神奈川県横須賀市津久井5-15-20","query":"津久井浜観光農園","placeId":"","photoIndex":0,"useAddress":true},"spot_459":{"name":"スターバックス リザーブ® ロースタリー 東京","address":"東京都目黒区青葉台2-19-23","query":"スターバックス リザーブ ロースタリー 東京","placeId":"ChIJq_fYt4iLGGARrOojmQ4IMyE","photoIndex":0,"useAddress":false},"spot_470":{"name":"さがみ湖MORI MORI","address":"神奈川県相模原市緑区若柳1634","query":"さがみ湖MORI MORI","placeId":"","photoIndex":0,"useAddress":true},"spot_471":{"name":"箱根強羅公園","address":"神奈川県足柄下郡箱根町強羅1300","query":"箱根強羅公園","placeId":"","photoIndex":8,"useAddress":true},"spot_472":{"name":"代々木公園","address":"東京都渋谷区代々木神園町2-1","query":"代々木公園","placeId":"","photoIndex":null,"useAddress":true},"spot_473":{"name":"駒沢オリンピック公園","address":"東京都世田谷区駒沢公園1-1","query":"駒沢オリンピック公園","placeId":"","photoIndex":7,"useAddress":true},"spot_474":{"name":"海沿いのキコリ食堂","address":"神奈川県鎌倉市材木座6-4-7 山ノ上ビル","query":"海沿いのキコリ食堂","placeId":"","photoIndex":null,"useAddress":true},"spot_475":{"name":"鎌倉海岸テーブル","address":"神奈川県横浜市西区高島2-18-1 そごう横浜店10F","query":"鎌倉海岸テーブル","placeId":"","photoIndex":null,"useAddress":true},"spot_476":{"name":"Aloha Food Factory（アロハフードファクトリー）","address":"神奈川県横浜市港北区新横浜2-100-45 キュービックプラザ新横浜9F","query":"Aloha Food Factory（アロハフードファクトリー）","placeId":"","photoIndex":8,"useAddress":true},"spot_477":{"name":"KICHIRI MOLLIS 新宿三丁目","address":"東京都新宿区新宿3-26-13 新宿中村屋ビル6F","query":"KICHIRI MOLLIS 新宿三丁目","placeId":"","photoIndex":3,"useAddress":true},"spot_478":{"name":"畳cafe&BAR くまさん家","address":"東京都世田谷区北沢2-34-8 KMビル3F","query":"畳cafe&BAR くまさん家","placeId":"","photoIndex":null,"useAddress":true},"spot_479":{"name":"新国立劇場","address":"東京都渋谷区本町1-1-1","query":"新国立劇場","placeId":"","photoIndex":6,"useAddress":true},"spot_480":{"name":"東京芸術劇場","address":"東京都豊島区西池袋1-8-1","query":"東京芸術劇場","placeId":"","photoIndex":0,"useAddress":true},"spot_481":{"name":"東急シアターオーブ","address":"東京都渋谷区渋谷2-21-1 渋谷ヒカリエ11階","query":"東急シアターオーブ","placeId":"","photoIndex":1,"useAddress":true},"spot_484":{"name":"国立能楽堂","address":"東京都渋谷区千駄ヶ谷4-18-1","query":"国立能楽堂","placeId":"","photoIndex":null,"useAddress":true},"spot_485":{"name":"横浜みなとみらいホール","address":"神奈川県横浜市西区みなとみらい2-3-6","query":"横浜みなとみらいホール","placeId":"","photoIndex":0,"useAddress":true},"spot_488":{"name":"Billboard Live YOKOHAMA","address":"神奈川県横浜市中区北仲通5-57-2 KITANAKA BRICK&WHITE 1F","query":"Billboard Live YOKOHAMA","placeId":"","photoIndex":7,"useAddress":true},"spot_489":{"name":"有明四季劇場","address":"東京都江東区有明2-1-29","query":"有明四季劇場","placeId":"","photoIndex":0,"useAddress":true}};
  window.KIBUN_HERO_SPOTS = HERO_SPOTS;
  const cfg=window.KIBUN_CONFIG||{};
  const english=/^en(?:-|$)/i.test(document.documentElement?.lang||'');
  const endpoint=cfg.placePhotoApiUrl;
  const imgs=[...document.querySelectorAll('img[data-hero-spot]')];
  // Preserve licensed venue photos; reviewed Kibun illustrations take precedence over Google requests.
  const APPROVED_SPOT_ILLUSTRATIONS=Object.freeze({
  "spot_319": "/assets/sns/article-spot-images/japanese-culture-experience-02.webp",
  "spot_320": "/assets/sns/article-spot-images/japanese-culture-experience-03.webp",
  "spot_318": "/assets/sns/article-spot-images/japanese-culture-experience-01.webp",
  "spot_255": "/assets/sns/article-spot-images/make-something-02.webp",
  "spot_253": "/assets/sns/article-spot-images/make-something-01.webp",
  "spot_249": "/assets/sns/article-spot-images/make-something-03.webp",
  "spot_250": "/assets/kibun-images/v2/pottery_hd.webp",
  "spot_246": "/assets/kibun-images/approved-202612/painting.webp",
  "spot_247": "/assets/kibun-images/approved-202612/daikanyama-painting.webp",
  "spot_248": "/assets/kibun-images/approved-202612/shinjuku-fluid-art.webp",
  "spot_252": "/assets/kibun-images/approved-202612/kintsugi.webp",
  "spot_370": "/assets/kibun-images/approved-202612/ring-making.webp",
  "spot_019": "/assets/kibun-images/approved-202612/noodle-making.webp",
  "spot_479": "/assets/kibun-images/approved-202612/ballet.webp",
  "spot_485": "/assets/kibun-images/approved-202612/orchestra.webp",
  "spot_484": "/assets/kibun-images/approved-202612/noh.webp",
  "spot_488": "/assets/kibun-images/approved-202612/jazz.webp",
  "spot_242": "/assets/kibun-images/approved-202612/kabuki.webp",
  "spot_101": "/assets/kibun-images/approved-202612/gallery.webp",
  "spot_481": "/assets/kibun-images/approved-202612/musical.webp",
  "spot_256": "/assets/kibun-images/approved-202612/washi.webp",
  "spot_243": "/assets/kibun-images/approved-202612/theatre-curtain.webp",
  "spot_244": "/assets/kibun-images/approved-202612/traditional-dance-fan.webp",
  "spot_245": "/assets/kibun-images/approved-202612/contemporary-theatre.webp",
  "spot_480": "/assets/kibun-images/approved-202612/pipe-organ.webp",
  "spot_482": "/assets/kibun-images/approved-202612/opera-score.webp",
  "spot_483": "/assets/kibun-images/approved-202612/revue-costume.webp",
  "spot_486": "/assets/kibun-images/approved-202612/chamber-music.webp",
  "spot_487": "/assets/kibun-images/approved-202612/noh-fan.webp",
  "spot_489": "/assets/kibun-images/approved-202612/family-musical.webp",
  "spot_416": "/assets/kibun-images/approved-202612/music-box.webp",
  "spot_050": "/assets/kibun-images/approved-202612/outdoor-sculpture.webp",
  "spot_053": "/assets/kibun-images/approved-202612/seaside-art.webp",
  "spot_152": "/assets/kibun-images/approved-202612/abstract-gallery.webp",
  "spot_153": "/assets/kibun-images/approved-202612/design-exhibition.webp",
  "spot_436": "/assets/kibun-images/approved-202612/folk-crafts.webp",
  "spot_304": "/assets/kibun-images/approved-202612/modern-art.webp",
  "spot_254": "/assets/kibun-images/approved-202612/food-replica.webp",
  "spot_368": "/assets/kibun-images/approved-202612/glass-engraving.webp",
  "spot_372": "/assets/kibun-images/approved-202612/custom-notebook.webp",
  "spot_375": "/assets/kibun-images/approved-202612/plum-syrup.webp",
  "spot_066": "/assets/kibun-images/approved-202612/japanese-art-history.webp",
  "spot_117": "/assets/kibun-images/approved-202612/art-deco-detail.webp",
  "spot_079": "/assets/kibun-images/approved-202612/art-books.webp",
  "spot_168": "/assets/kibun-images/approved-202612/childrens-literature.webp",
  "spot_027": "/assets/kibun-images/approved-202612/sensory-water.webp",
  "spot_136": "/assets/kibun-images/approved-202612/abstract-light.webp",
  "spot_174": "/assets/kibun-images/approved-202612/projected-art.webp",
  "spot_151": "/assets/kibun-images/approved-202612/goldfish-light.webp",
  "spot_439": "/assets/kibun-images/approved-202612/ceramic-art.webp",
  "spot_440": "/assets/kibun-images/approved-202612/coastal-architecture.webp",
  "spot_446": "/assets/kibun-images/approved-202612/narrative-exhibition.webp",
  "spot_251": "/assets/kibun-images/approved-202612/pottery-wheel.webp",
  "spot_386": "/assets/kibun-images/approved-202612/clay-trinkets.webp",
  "spot_383": "/assets/kibun-images/approved-202612/embroidered-patches.webp",
  "spot_424": "/assets/kibun-images/approved-202612/garden-sculpture.webp",
  "spot_430": "/assets/kibun-images/approved-202612/optical-illusion.webp",
  "spot_007": "/assets/kibun-images/approved-202612/soft-play-obstacles.webp",
  "spot_008": "/assets/kibun-images/approved-202612/indoor-tumble-play.webp",
  "spot_013": "/assets/kibun-images/approved-202612/nature-themed-soft-play.webp",
  "spot_032": "/assets/kibun-images/approved-202612/baby-ocean-play.webp",
  "spot_022": "/assets/kibun-images/approved-202612/indoor-snow-play.webp",
  "spot_028": "/assets/kibun-images/approved-202612/open-ended-art-play.webp",
  "spot_030": "/assets/kibun-images/approved-202612/digital-toy-play.webp",
  "spot_036": "/assets/kibun-images/approved-202612/storybook-soft-play.webp",
  "spot_035": "/assets/kibun-images/approved-202612/wooden-toy-table.webp",
  "spot_166": "/assets/kibun-images/approved-202612/forest-wood-toys.webp",
  "spot_321": "/assets/kibun-images/approved-202612/wooden-baby-play.webp",
  "spot_130": "/assets/kibun-images/approved-202612/storybook-art-play.webp",
  "spot_040": "/assets/kibun-images/approved-202612/indoor-adventure-climb.webp",
  "spot_492": "/assets/kibun-images/approved-202612/trampoline-play.webp",
  "spot_167": "/assets/kibun-images/approved-202612/indoor-rope-adventure.webp",
  "spot_298": "/assets/kibun-images/approved-202612/woodland-net-play.webp",
  "spot_201": "/assets/kibun-images/approved-202612/indoor-sand-buckets.webp",
  "spot_202": "/assets/kibun-images/approved-202612/toddler-support-play.webp",
  "spot_206": "/assets/kibun-images/approved-202612/hands-on-science-play.webp",
  "spot_210": "/assets/kibun-images/approved-202612/urban-pocket-playground.webp",
  "spot_292": "/assets/kibun-images/approved-202612/family-play-craft.webp",
  "spot_293": "/assets/kibun-images/approved-202612/city-soft-slide.webp",
  "spot_294": "/assets/kibun-images/approved-202612/cushion-ball-play.webp",
  "spot_295": "/assets/kibun-images/approved-202612/family-play-cafe.webp",
  "spot_490": "/assets/kibun-images/approved-202612/books-digital-play.webp",
  "spot_285": "/assets/kibun-images/approved-202612/brick-building-play.webp",
  "spot_299": "/assets/kibun-images/approved-202612/net-and-science-play.webp",
  "spot_322": "/assets/kibun-images/approved-202612/wood-and-ball-pit.webp",
  "spot_001": "/assets/kibun-images/approved-202612/colorful-theme-play.webp",
  "spot_100": "/assets/kibun-images/approved-202612/nature-play-cafe.webp",
  "spot_323": "/assets/kibun-images/approved-202612/holiday-kids-play.webp",
  "spot_083": "/assets/kibun-images/approved-202612/forest-play-train.webp",
  "spot_073": "/assets/kibun-images/approved-202612/flower-park-play.webp",
  "spot_099": "/assets/kibun-images/approved-202612/mall-play-corner.webp",
  "spot_055": "/assets/kibun-images/approved-202612/learning-discovery-play.webp",
  "spot_409": "/assets/kibun-images/approved-202612/green-hills-play.webp",
  "spot_002": "/assets/kibun-images/approved-202612/piano-keys-experience.webp",
  "spot_373": "/assets/kibun-images/approved-202612/cacao-chocolate-experience.webp",
  "spot_376": "/assets/kibun-images/approved-202612/watch-movement-experience.webp",
  "spot_379": "/assets/kibun-images/approved-202612/udon-dough-experience.webp"
});
  const PHOTO_PROVIDERS=new Set(['owned','official_permission','wikimedia_commons','open_license']);
  const trustedUrl=value=>{
    const raw=String(value||'').trim();
    if(!/^https:\/\//i.test(raw)&&!/^\/\/[^/]/.test(raw)) return '';
    try{const url=new URL(raw,location.href);return url.protocol==='https:'?url.href:'';}catch(_e){return '';}
  };
  const style=document.createElement('style');
  style.setAttribute('data-kibun-photo-trust','1');
  style.textContent=[
    '.kibun-gmaps-photo-credit{position:absolute;right:9px;bottom:9px;z-index:4;display:flex;flex-wrap:wrap;align-items:center;gap:5px 8px;max-width:calc(100% - 18px);padding:6px 9px;background:rgba(255,255,255,.96);border:1px solid rgba(36,35,31,.13);border-radius:9px;box-shadow:0 1px 8px rgba(0,0,0,.09);font-family:Roboto,Arial,sans-serif;font-size:12px;line-height:1.35;color:#1f1f1f;text-align:left}',
    '.kibun-gmaps-photo-credit a{color:#1f1f1f;text-decoration:underline;text-underline-offset:2px}',
    '.kibun-gmaps-photo-credit .kibun-gmaps-brand{font:400 12px/1.35 Roboto,Arial,sans-serif;color:#1f1f1f;white-space:nowrap;letter-spacing:normal}',
    '.kibun-gmaps-photo-credit .kibun-photo-author{display:inline-flex;gap:4px;align-items:center;min-width:0}',
    '.kibun-gmaps-photo-credit .kibun-photo-author img{width:17px!important;height:17px!important;min-width:17px;object-fit:cover;border-radius:50%;display:inline-block;opacity:1!important}',
    '.kibun-synthetic-photo-note{position:absolute;right:9px;bottom:9px;z-index:3;background:rgba(255,255,255,.94);color:#333;padding:5px 8px;border-radius:8px;font-size:12px;font-weight:500}',
    '.kibun-editorial-photo-credit{position:absolute;bottom:9px;right:9px;z-index:3;max-width:calc(100% - 18px);padding:5px 8px;background:rgba(255,255,255,.94);border-radius:8px;font-size:12px;color:#4f4942}',
    '.kibun-article-verified{font-size:12px;color:#655e56;margin:10px 0 16px}'
  ].join('\n');
  document.head.appendChild(style);
  const photoHost=img=>img.parentElement;
  const positionHost=host=>{
    if(host&&window.getComputedStyle&&window.getComputedStyle(host).position==='static')host.style.position='relative';
  };
  const syntheticNote=img=>{
    if(img.dataset.approvedIllustration!=='1'&&!/\/images\/ai\//.test(img.getAttribute('src')||''))return;
    const host=photoHost(img);if(!host)return;
    positionHost(host);
    if(host.querySelector('.kibun-synthetic-photo-note'))return;
    const label=document.createElement('span');
    label.className='kibun-synthetic-photo-note';label.textContent=english?(img.dataset.approvedIllustration==='1'?'AI illustration':'Illustrative image'):(img.dataset.approvedIllustration==='1'?'AIイメージ画像':'イメージ画像');
    label.title=english?'Not an actual venue, performance or exhibit photo.':'実在施設・公演の写真ではありません。展示作品も実物ではありません。';
    host.appendChild(label);
  };
  const revealFallback=img=>{
    if(img.dataset.heroClean==='1'&&img.dataset.heroState!=='ready')img.dataset.heroState='fallback';
    syntheticNote(img);
  };
  // The API already returns authorAttributions and a Google Maps source URL.
  // Never present its image when a usable source link cannot be shown.
  const addGoogleAttribution=(img,data)=>{
    const source=trustedUrl(data.photoGoogleMapsUri||data.placeGoogleMapsUri);
    const host=photoHost(img);
    if(!source||!host)return false;
    positionHost(host);
    host.querySelector('.kibun-gmaps-photo-credit')?.remove();
    const credit=document.createElement('div');
    credit.className='kibun-gmaps-photo-credit';
    credit.setAttribute('aria-label','写真の出典');
    const brand=document.createElement('a');
    brand.href=source;brand.target='_blank';brand.rel='noopener noreferrer';
    brand.className='kibun-gmaps-brand';
    brand.setAttribute('translate','no');brand.textContent='Google Maps';
    brand.setAttribute('aria-label','Google Mapsで写真の出典を確認');
    credit.appendChild(brand);
    for(const author of Array.isArray(data.authors)?data.authors:[]){
      if(!author||!author.displayName)continue;
      const href=trustedUrl(author.uri);
      const container=document.createElement(href?'a':'span');
      container.className='kibun-photo-author';
      if(href){container.href=href;container.target='_blank';container.rel='noopener noreferrer';}
      const avatar=trustedUrl(author.photoUri);
      if(avatar){const photo=document.createElement('img');photo.src=avatar;photo.alt='';photo.loading='lazy';container.appendChild(photo);}
      const name=document.createElement('span');
      name.textContent=String(author.displayName).slice(0,120);
      container.appendChild(name);credit.appendChild(container);
    }
    host.appendChild(credit);
    return true;
  };
  const preferredPhoto=img=>{
    const provider=String(img.dataset.photoProvider||'').trim();
    if(!PHOTO_PROVIDERS.has(provider))return false;
    // For third-party official/CC images, source and credit are required.
    const credit=String(img.dataset.photoCredit||'').trim();
    const url=trustedUrl(img.dataset.photoSourceUrl);
    if(provider!=='owned'&&(!credit||!url))return false;
    const host=photoHost(img);
    if(host&&credit&&!host.querySelector('.kibun-editorial-photo-credit')){
      const label=document.createElement('small');
      label.className='kibun-editorial-photo-credit';label.textContent='写真：'+credit.slice(0,160);
      if(url){const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=' 出典';label.appendChild(link);}
      host.appendChild(label);
    }
    img.dataset.heroState='fallback';
    return true;
  };
  const load=async img=>{
    if(img.dataset.heroResolved==='1')return;
    if(preferredPhoto(img))return;
    const approved=APPROVED_SPOT_ILLUSTRATIONS[img.dataset.heroSpot];
    if(approved){
      const previous=img.getAttribute('src')||'';
      img.dataset.approvedIllustration='1';
      img.dataset.heroResolved='1';
      img.alt=english?((img.alt||'Experience').replace(/ — AI illustration.*$/,'')+' — AI illustration, not an actual venue or performance photo'):(HERO_SPOTS[img.dataset.heroSpot]?.name||img.alt||'体験')+'のAIイメージ（実際の施設・公演ではありません）';
      const fallback=previous!==approved&&previous?previous:(img.dataset.illustrationFallback||'/images/ai/culture-interior.jpg');
      img.onerror=()=>{img.onerror=null;img.src=fallback;img.dataset.heroResolved='0';revealFallback(img);};
      if(previous!==approved)img.src=approved;
      revealFallback(img);
      return;
    }
    if(!endpoint||cfg.placePhotoEnabled===false||cfg.placePhotoMode==='off'){revealFallback(img);return;}
    const m=HERO_SPOTS[img.dataset.heroSpot];
    if(img.dataset.heroClean==='1')img.dataset.heroState='loading';
    if(!m){revealFallback(img);return;}
    try{
      const u=new URL(endpoint);
      u.searchParams.set('name',m.query||m.name);
      u.searchParams.set('address',m.useAddress===false?'':(m.address||''));
      if(m.placeId)u.searchParams.set('placeId',m.placeId);
      if(Number.isInteger(m.photoIndex))u.searchParams.set('photoIndex',String(m.photoIndex));
      const r=await fetch(u.toString(),{cache:'no-store'});
      if(!r.ok){revealFallback(img);return;}
      const d=await r.json();
      if(!d?.photoUri||d.matchConfidence==='low'){revealFallback(img);return;}
      const target=trustedUrl(d.photoUri);
      if(!target||!trustedUrl(d.photoGoogleMapsUri||d.placeGoogleMapsUri)){revealFallback(img);return;}
      const pre=new Image();
      pre.onload=()=>{
        if(!addGoogleAttribution(img,d)){revealFallback(img);return;}
        const oldSrc=img.getAttribute('src')||'';
        img.onerror=()=>{
          img.onerror=null;img.src=oldSrc;
          photoHost(img)?.querySelector('.kibun-gmaps-photo-credit')?.remove();
          img.dataset.heroResolved='0';img.dataset.heroState='fallback';syntheticNote(img);
        };
        img.src=target;img.dataset.heroResolved='1';img.dataset.heroState='ready';
        photoHost(img)?.querySelector('.kibun-synthetic-photo-note')?.remove();
      };
      pre.onerror=()=>revealFallback(img);
      pre.src=target;
    }catch(_e){revealFallback(img);}
  };
  imgs.forEach(load);

  // Never fabricate a "last checked" date. Display only dates recorded after
  // verification against the venue's current official information.
  document.querySelectorAll('article[data-kibun-verified]').forEach(article=>{
    const date=String(article.dataset.kibunVerified||'');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return;
    const parsed=new Date(date+'T00:00:00Z');
    if(Number.isNaN(parsed.getTime())||parsed.toISOString().slice(0,10)!==date)return;
    if(parsed.getTime()>Date.now())return;
    const marker=document.createElement('p');
    marker.className='kibun-article-verified';
    marker.textContent='掲載情報の最終確認：'+date.replace(/-/g,'/');
    const official=trustedUrl(article.dataset.kibunVerifiedSource);
    if(official){const a=document.createElement('a');a.href=official;a.target='_blank';a.rel='noopener noreferrer';a.textContent=' 公式情報';marker.appendChild(a);}
    (article.querySelector('.article-note')||article.querySelector('.article-hero')||article).appendChild(marker);
  });
})();


;/* v20.19.6 trust footer for magazine hub/articles */
(function kibunMagazineTrustFooter(){
  const footer=document.querySelector('.footer');
  if(!footer||footer.querySelector('.footer-trust-grid'))return;
  footer.classList.add('site-trust-footer','shell');
  footer.innerHTML=`<div class="footer-brand-block"><a class="brand footer-brand" href="/"><span class="brand-dot"></span>Kibun Trip</a><p>場所を探す前に、今日はどんな一日にしたいか。<br>気分から見つける、おでかけ提案。</p><a class="footer-email" href="mailto:hello@kibuntrip.com">hello@kibuntrip.com</a></div><div class="footer-trust-grid"><div><strong>探す</strong><a href="/spots/">スポット一覧</a><a href="/guide/">地域・テーマ別ガイド</a><a href="/whats-on/">今日・近日の体験</a><a href="/magazine/">記事</a><a href="/plans/">プラン</a></div><div><strong>Kibun</strong><a href="/about.html">Kibunについて</a><a href="/advertising.html">広告・アフィリエイトについて</a></div><div><strong>ポリシー</strong><a href="/privacy.html">プライバシーポリシー</a><a href="/terms.html">利用規約・免責</a><a href="/contact.html">お問い合わせ</a></div><div><strong>公式SNS</strong><a href="https://www.instagram.com/kibuntrip/" target="_blank" rel="me noopener noreferrer">Instagram ↗</a><a href="https://www.threads.net/@kibuntrip" target="_blank" rel="me noopener noreferrer">Threads ↗</a><a href="https://x.com/kibuntrip" target="_blank" rel="me noopener noreferrer">X ↗</a></div></div><div class="footer-bottom"><small>© 2026 Kibun Trip</small></div>`;
})();

