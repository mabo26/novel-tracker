import { useState, useEffect, useRef } from "react";

const SEED = [
  {title:"玫瑰安魂曲",author:"Headsup",renamed:true,characters:"大人/小妖怪",jobs:"調香師",summary:"大人與小妖怪",rating:4.6},
  {title:"四十九天",author:"子矜",renamed:false,characters:"偵探/鬼魂",jobs:"偵探",summary:"鬼魂等了一千五百年",rating:4.6},
  {title:"溺亡紙飛機",author:"西山月",renamed:false,characters:"試飛員/亞斯",jobs:"試飛員",summary:"ABO 高中同學 d害哥從A變O 生子 分開5年",rating:4.6},
  {title:"放學等我",author:"醬子貝",renamed:true,characters:"陳景深/喻繁",jobs:"IT學霸/攝影師",summary:"高中同學 小時候認識 分手六年復合",rating:4.6},
  {title:"網戀翻車指南",author:"醬子貝",renamed:true,characters:"向淮之/景歡",jobs:"大學生",summary:"學長和學弟 裝女生玩遊戲 好笑",rating:4.6},
  {title:"別來無恙",author:"北南",renamed:true,characters:"顧拙言/莊凡心",jobs:"珠寶設計師",summary:"兩人鄰居 高中同學 十年重逢",rating:4.6},
  {title:"偷風不偷月",author:"北南",renamed:true,characters:"項明章/沈若臻",jobs:"銀行行長",summary:"g民國穿越",rating:4.6},
  {title:"跨界演員",author:"北南",renamed:true,characters:"陸文/瞿燕庭",jobs:"18線明星/編劇導演",summary:"",rating:4.6},
  {title:"安知我意",author:"北南",renamed:true,characters:"戚時安/沈多意",jobs:"金融業操盤手",summary:"2人10年前見過 誤會沒在一起",rating:4.6},
  {title:"欲言難止",author:"麥香雞呢",renamed:true,characters:"陸赫揚/許則",jobs:"空軍上校/軍醫",summary:"ABO 高中同學 兩人Alpha",rating:4.6},
  {title:"囚于永夜",author:"麥香雞呢",renamed:true,characters:"顧盷遲/溫然",jobs:"陸軍上校/飛機設計",summary:"ABO g替身 beta換o嫁d",rating:4.6},
  {title:"非常關係",author:"北南",renamed:true,characters:"汪昊延/簡辛",jobs:"明星/耳鼻喉醫生",summary:"高中同學 9年後破鏡重圓",rating:4.6},
  {title:"惰性法則",author:"空菊",renamed:true,characters:"閻致/容柯",jobs:"時尚圈太子爺/明星",summary:"g前任出軌",rating:4.6},
  {title:"偽裝學渣",author:"木瓜黃",renamed:true,characters:"賀朝/謝俞",jobs:"高中生",summary:"高中同學 學霸裝學渣",rating:4.6},
  {title:"破雲",author:"淮上",renamed:true,characters:"嚴琊/江停",jobs:"刑警",summary:"雙刑警 g植物人三年 毒品",rating:4.6},
  {title:"我喜歡你的信息素",author:"引路星",renamed:true,characters:"路星辭/段嘉𧗠",jobs:"高中生",summary:"ABO 高中同學 學霸和校霸",rating:4.6},
  {title:"有名",author:"木更木更",renamed:true,characters:"梁漁/許驚蟄",jobs:"影帝/視帝",summary:"契約營業假戲真做",rating:4.6},
  {title:"秋以為期",author:"桃千歲",renamed:true,characters:"柯明軒/邊以秋",jobs:"軍官二代/黑老大",summary:"先P友後正",rating:4.6},
  {title:"空降熱搜",author:"顏涼雨",renamed:true,characters:"冉霖/陸以堯",jobs:"雙明星",summary:"娛樂圈 機場誤會開始",rating:4.6},
  {title:"頂級誘捕公式",author:"松子茶",renamed:true,characters:"陸清岩/林佑",jobs:"高中生",summary:"ABO 青梅竹馬 好兄弟突然各分化AO談戀愛",rating:4.6},
  {title:"橡樹與榛果",author:"雪碧喝喝",renamed:false,characters:"",jobs:"",summary:"ABO 兩人高中認識 分手11年d由B分化成A 追夫",rating:4.6},
  {title:"信息素缺失報告",author:"松子茶",renamed:true,characters:"謝淮舟/顧𧫴亦",jobs:"王家主/珠寶設計師",summary:"ABO d任務失憶g生病手術後假結婚 破鏡重圓",rating:4.6},
  {title:"熾火難熄",author:"松子茶",renamed:true,characters:"李庭言/林熾",jobs:"王總/模特",summary:"d暗戀的人結婚 兩人在酒吧相遇一夜情後相愛",rating:4.6},
  {title:"兩小無嫌猜",author:"北南",renamed:true,characters:"聶維山/尹千陽",jobs:"雕刻師古玩/體育生",summary:"竹馬 從小隔壁一起長大",rating:4.6},
  {title:"奇諾李維斯回信",author:"清明谷雨",renamed:true,characters:"趙聲閣/陳挽",jobs:"太子爺/私生子",summary:"港風 g暗戀d16年",rating:4.6},
  {title:"小行星",author:"微風幾許",renamed:true,characters:"凌澈/許棠舟",jobs:"歌手/模特變演員",summary:"ABO 破鏡重圓 珍貴信息素",rating:4.6},
  {title:"擁抱地心引力",author:"larivegauche",renamed:true,characters:"梁牧也/池羽",jobs:"高山攝影師/野雪自由式單板滑雪手",summary:"加拿大認識",rating:4.6},
  {title:"夏日過客",author:"小仲",renamed:true,characters:"姜信冬/賀聽",jobs:"樂團主唱/攝影師",summary:"破鏡重圓分手4年",rating:4.6},
  {title:"我還能搶救一下",author:"松子茶",renamed:true,characters:"裴知逸/沈眠",jobs:"",summary:"竹馬 系統綁定",rating:4.6},
  {title:"好騙",author:"松子茶",renamed:true,characters:"戚尋/柏西",jobs:"畫家/服裝設計師",summary:"破鏡重圓8年 g白富美 離家出走 認識d",rating:4.6},
  {title:"全世界盼我閙離婚",author:"松子茶",renamed:true,characters:"容逍/晏歸",jobs:"妖界大佬/天生靈骨人類",summary:"前世三千年前修仙無樾仙君",rating:4.6},
  {title:"入海氣旋",author:"銀飛殼",renamed:true,characters:"梁東言/姜閾",jobs:"頂流歌手/學霸",summary:"高中同學 分手8年",rating:4.6},
  {title:"暗河長明",author:"冷山就木",renamed:true,characters:"陸溓寧/李琰",jobs:"",summary:"ABO g有妻死亡 為了妻弟生病 強制愛",rating:4.6},
  {title:"已讀不回",author:"微風幾許",renamed:true,characters:"豐成煜/秦寶",jobs:"政客/模特明星",summary:"ABO 娃娃親 先婚後愛 小行星系列",rating:4.6},
  {title:"夜色深處",author:"淮上",renamed:true,characters:"顧遠/方謹",jobs:"",summary:"豪門爭奪 兩人血液稀有g是d的血袋",rating:4.6},
  {title:"提燈看刺刀",author:"淮上",renamed:true,characters:"韓越/楚慈",jobs:"部隊/科研員",summary:"d哥撞死g養母 g報仇",rating:4.6},
  {title:"洄天",author:"淮上",renamed:true,characters:"白晟/沈酌",jobs:"",summary:"末日世界 世界有進化者",rating:4.6},
  {title:"BE狂魔求生系統",author:"稚楚",renamed:false,characters:"夏知許/許其琛",jobs:"",summary:"小說系統",rating:4.6},
  {title:"我只喜歡你的人設",author:"稚楚",renamed:false,characters:"周自珩/夏習清",jobs:"國民演員/畫家",summary:"",rating:4.6},
  {title:"肖醫生他懷了死對頭的崽",author:"葫蘆醬",renamed:false,characters:"沈方煜/江敍",jobs:"醫生",summary:"情敵喝醉在一起 生女",rating:4.6},
  {title:"神棍也要晚自息",author:"拉棉花糖的兔子",renamed:true,characters:"孔宣/談瀟",jobs:"",summary:"孔雀神/楚巫(半人)",rating:4.6},
  {title:"營業悖論",author:"稚楚",renamed:true,characters:"裴聽頌/方覺夏",jobs:"",summary:"同男團隊友",rating:4.6},
  {title:"宦海繁華",author:"封与",renamed:true,characters:"袁諄/顧清",jobs:"財閥/市長",summary:"",rating:4.6},
  {title:"懸日",author:"稚楚",renamed:true,characters:"寧一宵/蘇洄",jobs:"CEO/裝置藝術家",summary:"高中同學 破六年 g雙相情感障礙",rating:4.6},
  {title:"你的雪人能活多久",author:"稚楚",renamed:true,characters:"傅讓夷/祝知希",jobs:"考古學教授/展人",summary:"AB戀",rating:4.6},
  {title:"囓合效應",author:"空菊",renamed:true,characters:"宋啟銘/林育舒",jobs:"汽車工程師/家辦分析師",summary:"商戰文",rating:4.6},
  {title:"恒星時刻",author:"稚楚",renamed:true,characters:"秦一隅/南乙",jobs:"吉他手主唱/貝斯主唱",summary:"g暗戀d多年 一起組樂團",rating:4.6},
  {title:"除我以外全員非人",author:"稚楚",renamed:true,characters:"雲永晝/衞桓",jobs:"",summary:"g妖怪重生變人類",rating:4.6},
  {title:"夜跑別在雷雨天",author:"空菊",renamed:true,characters:"賀亦巡/許培",jobs:"警察/信息素專家",summary:"平行時空",rating:4.6},
  {title:"天島效應",author:"池總渣",renamed:true,characters:"閔珂/黎因",jobs:"雪山向導/生態學博士生",summary:"破鏡重圓分手六年 d少族",rating:4.6},
  {title:"空花陽焰",author:"空菊",renamed:true,characters:"崔灼/白曇",jobs:"酒店副總/總祕",summary:"兩人之前是室友 g之前喜歡d哥",rating:4.6},
  {title:"可愛過敏原",author:"稚楚",renamed:false,characters:"宋煜/樂知時",jobs:"",summary:"偽兄弟 g小時候到d家住 g小麥過敏",rating:4.6},
  {title:"豪宅攻略",author:"空菊",renamed:true,characters:"尚庭枝/夏樂陽",jobs:"風水師/富二代",summary:"d火命借d三個月",rating:4.6},
  {title:"玩票",author:"空菊",renamed:true,characters:"姬文川/喬清許",jobs:"家傳收藏家/拍賣師",summary:"前期一點點小包養",rating:4.6},
  {title:"撒嬌症",author:"松子茶",renamed:true,characters:"拍樾/葉淅",jobs:"",summary:"d是g同父異母哥哥的竹馬 互相暗戀",rating:4.6},
  {title:"名裱",author:"空菊",renamed:true,characters:"閻宗琅/舒青末",jobs:"CEO/裱畫師",summary:"年上",rating:4.6},
  {title:"默讀",author:"Priest",renamed:true,characters:"駱聞舟/費渡",jobs:"警察/富二代",summary:"故事非常長",rating:4.6},
  {title:"1992",author:"HeadsUp",renamed:false,characters:"",jobs:"貨車司機/公路站員工",summary:"公路文",rating:4.6},
  {title:"裝A作勢",author:"松子茶",renamed:true,characters:"許琮/夏焰",jobs:"",summary:"ABO 同男團",rating:4.6},
  {title:"我最好的朋友",author:"吳百萬",renamed:true,characters:"謝明喬/秦恪",jobs:"明星/上班族",summary:"破鏡重圓 兩個人一直當好朋友",rating:4.6},
  {title:"撞入白晝",author:"引路星",renamed:true,characters:"郁槐/徐以年",jobs:"鬼族/除妖師",summary:"",rating:4.6},
  {title:"謀殺黃昏",author:"折周",renamed:true,characters:"陳寄/林思弦",jobs:"作家/小演員",summary:"高中同學",rating:4.6},
  {title:"貓總會被蝴蝶吸引",author:"引路星",renamed:true,characters:"商隨/時綺",jobs:"畫家/大學生",summary:"ABO",rating:4.6},
  {title:"情人草",author:"止咳糖漿",renamed:false,characters:"季凡川/謝柯",jobs:"明星/娛樂公司副總",summary:"",rating:4.6},
  {title:"星星草",author:"止咳糖漿",renamed:false,characters:"楚白焰/顏安青",jobs:"海洋公園美男魚/自閉症陶藝師",summary:"",rating:4.6},
  {title:"退役當體育老師的養老日常",author:"七七桶",renamed:true,characters:"燕習/祁衍",jobs:"數學老師/全國滑雪選手",summary:"",rating:4.6},
  {title:"真實遺願清單",author:"卡比丘",renamed:true,characters:"莊敍/李善情",jobs:"生醫科技CEO",summary:"年少相識g身體不好",rating:4.6},
  {title:"噓別說話",author:"小神j的毛衣",renamed:true,characters:"呂空昀/虞小文",jobs:"醫生/警察",summary:"ABO",rating:4.6},
  {title:"異瞳",author:"青小雨",renamed:true,characters:"邢瑜/林皓仁",jobs:"",summary:"前世今生",rating:4.6},
  {title:"囚鳥",author:"白芥子",renamed:true,characters:"霍隆庭/岑司祁",jobs:"CEO/建築系學生",summary:"先金主關係",rating:4.6},
  {title:"完美無缺",author:"金鋼圈",renamed:true,characters:"陸進朗/文家寕",jobs:"雙影帝",summary:"g重生",rating:4.6},
  {title:"和影帝結婚後爆紅全網",author:"江酒渡",renamed:true,characters:"顧晚洲/皓沐",jobs:"雙影視",summary:"懸疑推理 g天才",rating:4.6},
  {title:"頂配天團",author:"蝶之靈",renamed:true,characters:"莫巡/方隱年",jobs:"",summary:"男團成長",rating:4.6},
  {title:"退路",author:"金剛圈",renamed:true,characters:"喬慕冬/何喻",jobs:"",summary:"g替暗戀的人頂罪入獄 碰上d",rating:4.6},
  {title:"好運時間",author:"卡比丘",renamed:true,characters:"蔣舸/陶思稚",jobs:"",summary:"g自閉 破鏡重圓",rating:4.6},
  {title:"禁區",author:"空菊",renamed:true,characters:"鄭明奕/江遲景",jobs:"頂罪經濟罪犯/監獄圖書館管理",summary:"",rating:4.6},
  {title:"藏風",author:"木瓜黃",renamed:true,characters:"虞尋/雲詞",jobs:"",summary:"校園 兩人同高中 敵對d暗戀g 大學同法律",rating:4.6},
  {title:"紈絝重生",author:"承越",renamed:true,characters:"霍宗濯/姜落",jobs:"",summary:"小時候被抱錯 90年代",rating:4.6},
  {title:"咸魚結婚",author:"承越",renamed:true,characters:"秦嶺/佟貝貝",jobs:"",summary:"相親結婚",rating:4.6},
  {title:"最強男神",author:"蝶之靈",renamed:true,characters:"劉川/吳文澤",jobs:"",summary:"電競武林",rating:4.6},
  {title:"替身相許",author:"蒼梧賓白",renamed:true,characters:"霍明鈞/謝觀",jobs:"",summary:"10年前g救d",rating:4.6},
  {title:"真假少爺攜手出櫃了",author:"言笙笙",renamed:true,characters:"陸明驍/姜懷瑜",jobs:"",summary:"嬰兒時期抱錯",rating:4.6},
  {title:"你的男朋友我要了",author:"玖寶",renamed:true,characters:"謝嶼辰/林韞聲",jobs:"王總/律師",summary:"g被男友劈腿",rating:4.6},
  {title:"一級律師",author:"木蘇里",renamed:true,characters:"顧晏/燕綏之",jobs:"",summary:"兩人師生關係",rating:4.6},
  {title:"這題超綱了",author:"木瓜黃",renamed:true,characters:"邵湛/許盛",jobs:"",summary:"校園文 互穿",rating:4.6},
  {title:"ABO垂耳執事",author:"麟潛",renamed:true,characters:"陸上錦/言逸",jobs:"",summary:"ABO",rating:4.6},
  {title:"聯姻後兩條鹹魚被迫翻身",author:"言笙笙",renamed:true,characters:"展煜/孔淮殊",jobs:"",summary:"ABO",rating:4.6},
  {title:"一覺醒來，聽說我結婚了",author:"木瓜黃",renamed:true,characters:"顾延舟/邵司",jobs:"",summary:"演藝 辦案",rating:4.6},
  {title:"偽裝影帝粉絲後我紅了",author:"腓腓與魚",renamed:true,characters:"陸時續/唐遲星",jobs:"",summary:"娛樂圈",rating:4.6},
  {title:"Deshope-我的無謂的希望",author:"Deshope",renamed:false,characters:"雙演員",jobs:"演員",summary:"破鏡重圓",rating:4.6},
  // 4.5
  {title:"非愛不可",author:"巫哲",renamed:true,characters:"徐笑天/洛軒",jobs:"",summary:"高中同學 吃回頭草",rating:4.5},
  {title:"偽裝對家",author:"蘇染青",renamed:true,characters:"楚雲淵/夏懐星",jobs:"",summary:"竹馬 選秀節目",rating:4.5},
  {title:"他的白月光竟然是我",author:"一枚紐扣",renamed:true,characters:"蘇原久/許昱",jobs:"品牌總裁/小透明明星",summary:"",rating:4.5},
  {title:"被前任的白月光看上了",author:"普通的鹿",renamed:true,characters:"談恪/謝栗",jobs:"金融大佬/物理學家",summary:"",rating:4.5},
  {title:"協議精分",author:"言笙笙",renamed:true,characters:"季臨戈/沈辭舟",jobs:"",summary:"穿書同身體",rating:4.5},
  {title:"白月光他彎得突然",author:"常安十九畫",renamed:true,characters:"陸惟名/沙鷗",jobs:"",summary:"高中同學 分10年",rating:4.5},
  {title:"我白月光對抑製劑過敏",author:"比卡比",renamed:true,characters:"陸衡/郁漣城",jobs:"",summary:"ABO 娛樂圈",rating:4.5},
  {title:"偽裝A的變異Omega",author:"禪梵生",renamed:true,characters:"韓熠/謝迤宸",jobs:"演員",summary:"ABO d暗戀g多年",rating:4.5},
  {title:"櫻桃大佬他又甜又軟",author:"言笙笙",renamed:true,characters:"遲九淵/陶苒",jobs:"",summary:"",rating:4.5},
  {title:"婚綠",author:"海膽吞拿魚",renamed:false,characters:"信託寶貝/留子",jobs:"",summary:"",rating:4.5},
  {title:"失憶後把對家當老公",author:"胡桃雲片",renamed:true,characters:"凌予/喻沅",jobs:"",summary:"g失憶",rating:4.5},
  {title:"賜我直男",author:"承越",renamed:true,characters:"陸鷗洵/孟燃",jobs:"",summary:"竹馬 g先暗戀d",rating:4.5},
  {title:"半衰期",author:"薪費復蘇",renamed:true,characters:"賀一言/楚鴻",jobs:"公司上下級/藥公司",summary:"",rating:4.5},
  {title:"術後熱",author:"嘟嘟俠",renamed:true,characters:"沈百川/路回",jobs:"",summary:"重生破鏡重圓",rating:4.5},
  {title:"單向通行",author:"金剛圈",renamed:true,characters:"明鷺川/夏文南",jobs:"",summary:"ABO g車禍失憶",rating:4.5},
  {title:"頂流非要和我炒CP",author:"初七見喜",renamed:true,characters:"凌徹/淮月",jobs:"",summary:"古穿今",rating:4.5},
  {title:"不紅就要回家繼承家業",author:"長生",renamed:true,characters:"容晉/池斐然",jobs:"影帝/太子",summary:"重生",rating:4.5},
  {title:"嫁給好兄弟",author:"承越",renamed:true,characters:"陆洵/梁栩生",jobs:"",summary:"竹馬 先婚後愛",rating:4.5},
  {title:"擧附",author:"承越",renamed:true,characters:"穆行天/秋澄",jobs:"",summary:"先金主再分手",rating:4.5},
  {title:"重生後和死對頭結婚了",author:"林不歡",renamed:true,characters:"季無修/黎然",jobs:"",summary:"d是g家名義上的養子",rating:4.5},
  {title:"有彎同當",author:"承越",renamed:true,characters:"邊樾/林一年",jobs:"",summary:"竹馬",rating:4.5},
  {title:"他給的實在太多了",author:"承越",renamed:true,characters:"談兆天/程郁",jobs:"",summary:"g是單身主義者",rating:4.5},
  {title:"熱搜預定",author:"靠靠",renamed:true,characters:"陸邢文/費可",jobs:"影帝/小透明",summary:"先婚後愛",rating:4.5},
  {title:"嫁給豪門大boss",author:"承越",renamed:true,characters:"陆琛/贺晓远",jobs:"",summary:"同公司上下屬",rating:4.5},
  {title:"一夜之後閃婚了",author:"承越",renamed:true,characters:"骆萧/温然",jobs:"首富之子",summary:"",rating:4.5},
  {title:"我的條件不允許我不紅",author:"承越",renamed:true,characters:"靳锋/汪洋",jobs:"",summary:"重生",rating:4.5},
  {title:"影帝竟是孩子他爸",author:"承越",renamed:true,characters:"沈濯/于逸秋",jobs:"影帝",summary:"做試管孩子做到影帝的",rating:4.5},
  {title:"凶神",author:"柳滿坡",renamed:true,characters:"高坤/李熒藍",jobs:"",summary:"兩人年少認識 d殺人入獄 分開六年",rating:4.5},
  {title:"如果今夜不下雨",author:"三道",renamed:true,characters:"賀崢/林向北",jobs:"律師/泊車員",summary:"高中同學 分手十年",rating:4.5},
  {title:"林中鹿",author:"她行歌",renamed:true,characters:"李既白/林深",jobs:"",summary:"五部典第一 g是d家從小培養人但其實是來復仇的",rating:4.5},
  {title:"蒼狗",author:"她行歌",renamed:true,characters:"魏啟東/姜小溪",jobs:"",summary:"五部典第二 d失憶g救",rating:4.5},
  {title:"十米之內",author:"困崽",renamed:true,characters:"寧熠輝/沈之行",jobs:"",summary:"同公司 g深櫃 網友",rating:4.5},
  {title:"赤道雨",author:"魚望池",renamed:true,characters:"梁清舟/蘇聽南",jobs:"",summary:"d暗戀g多年 g有白月光",rating:4.5},
  {title:"入睡指南",author:"卡比丘",renamed:true,characters:"寧亦惟/梁崇",jobs:"王總/天才物理生",summary:"d小時候被偷換",rating:4.5},
  {title:"無盡之城",author:"蝶之靈",renamed:true,characters:"徐少謙/安岩",jobs:"影帝/小天王",summary:"從小一起長大",rating:4.5},
  {title:"你在終點等我",author:"一只阿柴",renamed:false,characters:"",jobs:"",summary:"同男團",rating:4.5},
  {title:"隔岸縱火",author:"一只阿柴",renamed:false,characters:"",jobs:"明星/經紀人",summary:"",rating:4.5},
  {title:"王機長歡迎登機",author:"時雲柚",renamed:true,characters:"賀時嶼/雲翊",jobs:"機長/飛機設計師",summary:"",rating:4.5},
  {title:"在總攻文裡走純愛1v1路線",author:"茄子豆腐堡",renamed:true,characters:"楚望南/夏青陸",jobs:"",summary:"竹馬一起長大",rating:4.5},
  {title:"千萬個片刻",author:"苦司",renamed:true,characters:"季一南/李不凡",jobs:"植物學家/熱愛極限運動的攝影師",summary:"重生",rating:4.5},
  {title:"把白月光綁在身邊當炮友",author:"第五肋間",renamed:false,characters:"",jobs:"CEO/玩具設計師",summary:"雙向暗戀破鏡重圓",rating:4.5},
  {title:"過電",author:"卡比丘",renamed:true,characters:"楊恪/郁知年",jobs:"",summary:"d爺爺年輕喜歡g奶奶",rating:4.5},
  {title:"貓冬",author:"清明谷雨",renamed:true,characters:"周澈/岑裡",jobs:"",summary:"前飼養者/小貓 貓妖",rating:4.5},
  {title:"大神養成計劃",author:"淮上",renamed:true,characters:"衛鴻/段寒之",jobs:"小透明明星/大導演",summary:"",rating:4.5},
  {title:"浮木行人",author:"折周",renamed:true,characters:"周維輕/喻衡",jobs:"音樂製作人/電腦程序員",summary:"",rating:4.5},
  {title:"在阿拉斯加的春天",author:"勺棠",renamed:true,characters:"章離/顧燈",jobs:"野生動物攝影師/歌星",summary:"",rating:4.5},
  {title:"落俗遊戲",author:"雲上飛魚",renamed:true,characters:"紀馳/夏安遠",jobs:"王總/雜貨店老闆明星",summary:"高中同學",rating:4.5},
  {title:"不講道理",author:"清明谷雨",renamed:true,characters:"段淵/陸斯揚",jobs:"雙總",summary:"g媽保護d死亡",rating:4.5},
  {title:"小翻譯討薪記",author:"空菊",renamed:true,characters:"武澤昊/文佳軒",jobs:"",summary:"認錯人討薪水",rating:4.5},
  {title:"鹿陷虎口",author:"空菊",renamed:true,characters:"薜文松/林路",jobs:"IT CEO/大四學長",summary:"先婚後愛",rating:4.5},
  {title:"圖書編輯勸退實錄",author:"空菊",renamed:true,characters:"梅雨琛/白思君",jobs:"作家/編輯",summary:"車微多",rating:4.5},
  {title:"熖熾",author:"白芥子",renamed:true,characters:"湛時禮/徐燊",jobs:"",summary:"港劇風",rating:4.5},
  {title:"沉錨效應",author:"空菊",renamed:true,characters:"禹修/葉語辰",jobs:"影帝/富家子編劇",summary:"破鏡重圓分開八年 學長學弟g喜歡演戲生病",rating:4.5},
  {title:"野蠻成癮",author:"空菊",renamed:true,characters:"李暮/寧悠",jobs:"護林員/家世顯赫",summary:"新疆",rating:4.5},
  {title:"飛行有跡",author:"順頌商祺",renamed:true,characters:"嚴岸闊/邊跡",jobs:"律師/空乘員",summary:"飛機上相識",rating:4.5},
  {title:"鳳凰單叢",author:"醉也真",renamed:true,characters:"範逸/謝一念",jobs:"經商/攝影",summary:"滑雪場 g是d髮小男友",rating:4.5},
  {title:"褻魚",author:"赤腳道今日周幾",renamed:true,characters:"李觀復/余恭",jobs:"台長/演員",summary:"d大g17歲",rating:4.5},
  {title:"三分之一",author:"半緣修道",renamed:true,characters:"徐斐/李棲",jobs:"大學教授/金融業",summary:"g有男友d一見鐘情追",rating:4.5},
  {title:"明日星程",author:"金鋼圈",renamed:true,characters:"楊悠明/夏星程",jobs:"國民影帝/入行六年明星",summary:"同演同志電影入戲太深相愛 d有前妻",rating:4.5},
  {title:"深巷有光",author:"潭石",renamed:true,characters:"江岌/秦青卓",jobs:"樂團主唱/前歌手",summary:"父欠債母自殺/耳朵生病 後為d比賽導師",rating:4.5},
  {title:"兩意",author:"她行歌",renamed:true,characters:"聞君何/白離",jobs:"聞總/戰地記者",summary:"五部典第五 d有前男友 g被d朋友欺負 後分手破鏡",rating:4.5},
  {title:"失溫玫瑰",author:"她行歌",renamed:true,characters:"萬重為/時溫",jobs:"萬總/植物學家",summary:"五部曲第四 d報仇假結婚真愛 g被利用",rating:4.5},
  {title:"白日貪婪",author:"她行歌",renamed:true,characters:"言和/牧星野",jobs:"王總/富少",summary:"五部曲之三 竹馬 破鏡重圓分5年 兩人父母出軌分手 後慘",rating:4.5},
  {title:"第七十天",author:"大風不是木偶",renamed:true,characters:"楊書逸/紹吳",jobs:"地政師/老師",summary:"高中同學 g暗戀d d被直掰彎 g恋愛腦為d犧牲",rating:4.5},
  {title:"在校生：軍校生",author:"蝶之靈",renamed:true,characters:"西澤/林遠",jobs:"王子/將軍",summary:"ABO 高校同學",rating:4.5},
  {title:"閣樓裏的月亮",author:"十二三",renamed:true,characters:"韓聿/嚴楊",jobs:"",summary:"高中同學相戀一年d家貧 十年後重圓",rating:4.5},
  {title:"暗戀翻車後",author:"松子茶",renamed:true,characters:"戚尋/柏西",jobs:"王總/雜誌副總編",summary:"g暗戀了六年 一夜關係開始交往",rating:4.5},
  {title:"戀愛預約",author:"引路星",renamed:true,characters:"賀逾景/姜留歲",jobs:"頂流歌手/演員",summary:"娛樂圈文 拍MV認識",rating:4.5},
  {title:"真真假假",author:"larivegauche",renamed:true,characters:"沈佳城/秦臻",jobs:"主席政客/軍官",summary:"ABO AA戀",rating:4.5},
  {title:"南方海嘯",author:"卡比丘",renamed:true,characters:"趙競/韋嘉易",jobs:"王總/攝影師",summary:"参加婚禮遇到海嘯",rating:4.5},
  {title:"戀愛法則",author:"秦三見",renamed:true,characters:"沈徽明/索焬",jobs:"王總/空少",summary:"兩人機上認識 g冷淡d熱情",rating:4.5},
  {title:"不生不熟",author:"不問三九",renamed:true,characters:"韓方馳/何樂知",jobs:"牙醫/工程師",summary:"d和g高中同學 g上大學另談恋愛8年分手",rating:4.5},
  {title:"上司總是撩我撩我",author:"醬子貝",renamed:true,characters:"譚敍/宿維安",jobs:"太子爺/手遊畫手",summary:"公司老闆和屬下",rating:4.5},
  {title:"深欲",author:"白芥子",renamed:true,characters:"封肆/陸璟深",jobs:"空軍後私人飛機機師/肖總",summary:"三年前非洲相遇 g走d到處找了三年",rating:4.5},
  {title:"沖墜",author:"燒椒蓋飯",renamed:false,characters:"",jobs:"高樓擦玻璃工/極限攀登攝影師",summary:"後來兩個人一起變成登山家 四海為家",rating:4.5},
  {title:"這戀愛一定要談嗎",author:"松子茶",renamed:true,characters:"陳柏青/薑遊",jobs:"醫生/吉他手",summary:"竹馬一起長大 d15喜歡g g18喜歡d 分手半年 父母結婚",rating:4.5},
  {title:"別惹火",author:"松子茶",renamed:true,characters:"陸昭/夏余",jobs:"王總/畫廊老闆",summary:"g暗戀d三年 灰心假結婚 d三年後回頭 破鏡重圓",rating:4.5},
  {title:"過門",author:"priest",renamed:true,characters:"竇尋/徐西臨",jobs:"教授/肖總",summary:"高中同學 破鏡重圓分手8年",rating:4.5},
  {title:"戲精初戀指南",author:"松子茶",renamed:true,characters:"傅聞善/謝晚星",jobs:"歌星/演員",summary:"先do後愛 雙向初戀",rating:4.5},
  {title:"惹不起",author:"微風幾許",renamed:true,characters:"商南星/關笑",jobs:"大學生/博士生",summary:"先do後愛 北海道 d爸害g全家",rating:4.5},
  {title:"空白罪狀",author:"空菊",renamed:true,characters:"楊時嶼/靳舟",jobs:"法官/律師",summary:"d是g家教 g父母被害而亡",rating:4.5},
  {title:"追尾",author:"潭石",renamed:true,characters:"遲明堯/李楊驍",jobs:"王總/不紅被封殺明星",summary:"",rating:4.5},
  {title:"你的距離",author:"公子優",renamed:true,characters:"柏昌意/庭霜",jobs:"教授/學生",summary:"差12歲 因社交軟體認識",rating:4.5},
  {title:"全球高考",author:"木蘇里",renamed:true,characters:"秦究/游惑",jobs:"考官001/考官A",summary:"特別題材",rating:4.5},
  {title:"從萬米高空降臨",author:"rivegauche",renamed:true,characters:"陳佳宇/方皓",jobs:"機長/航管員",summary:"大學學長弟",rating:4.5},
  {title:"靠臉吃飯的我",author:"引路星",renamed:true,characters:"陸嘉陽/薛眠",jobs:"新星/二世祖明星",summary:"ABO 兩個人是大學同學d暗戀g 5年",rating:4.5},
  {title:"你親我一下",author:"引路星",renamed:true,characters:"關鶴/謝聞星",jobs:"遊戲公司王總/遊戲主播",summary:"破鏡重圓 g因奶反對分手 初中學長弟",rating:4.5},
  {title:"談戀愛不如追星",author:"引路星",renamed:true,characters:"賀棲川/祝良機",jobs:"影帝/流量明星",summary:"g是d忠實粉絲 粉了七年 為了d入行 一夜情",rating:4.5},
  {title:"袖手旁觀",author:"清明谷雨",renamed:true,characters:"裴律/姜醒",jobs:"實驗室負責人/研究生",summary:"g被抄襲 d喜歡g很久",rating:4.5},
  {title:"我們已經分手了",author:"御小凡",renamed:true,characters:"陳謙/劉帆",jobs:"王總/設計公司文案",summary:"破鏡重圓 分手7年",rating:4.5},
  {title:"彩虹琥珀",author:"木更木更",renamed:true,characters:"妟舒望/鄭予安",jobs:"王總/銀行肖總",summary:"直掰彎 d暗戀g",rating:4.5},
  {title:"隱衷",author:"余醒",renamed:true,characters:"尹諶/唐柊",jobs:"醫生/小明星",summary:"ABO 破鏡重回 高中同學 分手七年 g腺體二次傷害",rating:4.5},
  {title:"離婚之後我還穿著你的外套",author:"不問三九",renamed:true,characters:"方紹一/原野",jobs:"影帝/作家",summary:"大學同學 離婚再和好",rating:4.5},
  {title:"高燒不退",author:"苦司",renamed:true,characters:"陳子兼/江佟",jobs:"刑警/醫生",summary:"高中同學 d暗戀10年",rating:4.5},
  {title:"月巟失眠",author:"cotton",renamed:false,characters:"",jobs:"體育生/美術",summary:"香港同學 學校文",rating:4.5},
  {title:"撿星星",author:"不問三九",renamed:true,characters:"刑炎/秦放",jobs:"",summary:"大學學長學弟 分開2年後復合",rating:4.5},
  {title:"無冕之王",author:"矯枉過正",renamed:true,characters:"宋瑜/唐珵",jobs:"大學教授/記者",summary:"家人認識 18歲分開30幾復合",rating:4.5},
  {title:"理想型",author:"linxuan",renamed:true,characters:"趙悅洋/余曉",jobs:"王總/博士班學生",summary:"炮友轉正 g有高中白月光",rating:4.5},
  {title:"我死對頭終於破產了",author:"醬子貝",renamed:true,characters:"秦滿/紀燃",jobs:"王總/賽車手",summary:"初高中學長學弟",rating:4.5},
  {title:"我真没有追你",author:"勺棠",renamed:true,characters:"謝斯𧫴/白芷",jobs:"影帝/小紅",summary:"參加綜藝在一起",rating:4.5},
  {title:"百年不合",author:"北南",renamed:true,characters:"霍學川/方知謹",jobs:"",summary:"同產房 同偶像團體 竹馬",rating:4.5},
  {title:"心眼",author:"北南",renamed:true,characters:"梁承/喬苑林",jobs:"心外醫生/記者",summary:"2人8年前分開 d救g命 殺義父",rating:4.5},
  {title:"碎玉投珠",author:"北南",renamed:true,characters:"丁漢白/紀慎語",jobs:"雕刻師",summary:"師兄弟",rating:4.5},
  {title:"閉嘴你這假粉",author:"Your唯",renamed:true,characters:"沈謂行/葉九月",jobs:"流量明星/大學學生",summary:"前包養",rating:4.5},
  {title:"一醉經年",author:"水千丞",renamed:true,characters:"宋居寒/何故",jobs:"明星/工程師",summary:"兩人高中認識交往6年 攻渣",rating:4.5},
  {title:"囂張",author:"巫哲",renamed:true,characters:"林無隅/丁霽",jobs:"",summary:"高中認識上同一大學 g算命d學神",rating:4.5},
  {title:"pubg世紀網戀",author:"醬子貝",renamed:true,characters:"易琛/喻延",jobs:"王總/遊戲主播",summary:"",rating:4.5},
  {title:"針鋒相對",author:"水千丞",renamed:true,characters:"原煬/顧青裴",jobs:"",summary:"差11歲",rating:4.5},
  {title:"如珠如寶",author:"Seven",renamed:false,characters:"",jobs:"王總/珠寶賣家",summary:"私生子 g拿了別人的身份後腦生病",rating:4.5},
  {title:"超级偶像",author:"安静安静聽我說",renamed:false,characters:"",jobs:"演員/站哥",summary:"d暗戀g 5年",rating:4.5},
  {title:"留在原地",author:"重度酒精過敏患者",renamed:false,characters:"",jobs:"頂流/幼教心理老師",summary:"大學學長弟 破鏡五年重圓",rating:4.5},
  {title:"過時不侯",author:"牆頭蹦迪就是我",renamed:false,characters:"",jobs:"王總/時尚博主設計師",summary:"青梅竹馬 結婚帶球跑 追妻文",rating:4.5},
  {title:"過期不侯",author:"精分與小透明",renamed:false,characters:"",jobs:"王總/設計師",summary:"大學相戀 追妻文",rating:4.5},
  {title:"乾杯",author:"cotton",renamed:false,characters:"",jobs:"王總/脫口秀演員",summary:"逆差三歲",rating:4.5},
  {title:"真相是假",author:"17",renamed:false,characters:"",jobs:"雙影帝",summary:"高中学長学弟 破鏡重圓 追妻",rating:4.5},
  {title:"愛的五種語言",author:"重度酒精過敏患者",renamed:false,characters:"",jobs:"王總/戀愛顧問",summary:"d有無感症 g戀愛老師",rating:4.5},
  {title:"奈何奈何",author:"咦不是上週剛見過嗎",renamed:false,characters:"",jobs:"跳舞/設計師",summary:"外賣認識 法國留學",rating:4.5},
  {title:"黑王子",author:"peter pan",renamed:false,characters:"",jobs:"",summary:"異父異母兄弟 d三歲住一起 尋找黑王子寶石",rating:4.5},
  {title:"呼啸而過",author:"知之度",renamed:false,characters:"",jobs:"",summary:"富二代 雙直男變彎",rating:4.5},
  {title:"好消息壞消息",author:"一隻阿柴",renamed:false,characters:"宇擒顧縱/宇和爍",jobs:"",summary:"宇和爍雙胞胎 宇和顧高中同學",rating:4.5},
  {title:"雨水翡翠",author:"安靜安靜聽我說",renamed:false,characters:"",jobs:"街舞/設計師",summary:"兩人初中高中認識 分開6年重逢",rating:4.5},
  {title:"偷戀",author:"南極赤道",renamed:false,characters:"",jobs:"雕刻師黑手黨/室內設計師",summary:"長篇",rating:4.5},
  {title:"打個噴嚏",author:"西山月",renamed:false,characters:"",jobs:"極限運動/設計師",summary:"因極光旅遊認識 雪崩",rating:4.5},
  {title:"欲夜無眠",author:"昕心心",renamed:false,characters:"",jobs:"王頂流",summary:"爲d孩子退圈 分開七年",rating:4.5},
  {title:"冷空氣",author:"雪碧喝嗎17",renamed:false,characters:"",jobs:"王總/鋼琴家",summary:"ABO 相親結婚",rating:4.5},
  {title:"格拉斯玫瑰",author:"gaigai",renamed:false,characters:"",jobs:"板仔/調香師",summary:"d奧運金牌g後嗅覺不好",rating:4.5},
  {title:"這次真的結婚了",author:"PrimSix",renamed:false,characters:"",jobs:"雙頂流",summary:"雙方父母互相認識 建議結婚",rating:4.5},
  {title:"怎麼說我不愛你",author:"Gogo.z",renamed:false,characters:"",jobs:"王總/特助",summary:"d有白月光死了",rating:4.5},
  {title:"了了",author:"一隻阿柴",renamed:false,characters:"",jobs:"醫生/酒吧老闆設計師",summary:"g利用同學 直掰彎d",rating:4.5},
  {title:"無月潮汐",author:"筱九笙",renamed:false,characters:"",jobs:"配音演員",summary:"d爸媽明星 失聲離開後回",rating:4.5},
  {title:"我生命中最後一個騙子",author:"遲也不遲",renamed:false,characters:"",jobs:"電腦/攝影師",summary:"國高中同學 互相暗戀",rating:4.5},
  {title:"金主",author:"一地鵝毛",renamed:false,characters:"",jobs:"王總/18線明星",summary:"包養關係",rating:4.5},
  {title:"低溫致幻",author:"蘸點嚶嚶軟妹醬",renamed:false,characters:"",jobs:"",summary:"ABO 換腺體",rating:4.5},
  {title:"那年夏天風在吹",author:"一隻阿柴",renamed:false,characters:"",jobs:"律師/會計師",summary:"高中同學 g暗戀d 重逢",rating:4.5},
  {title:"後街",author:"一隻阿柴",renamed:false,characters:"",jobs:"摩托車手/醫生",summary:"從小住在一起 d離開8年",rating:4.5},
  {title:"颱風過境",author:"一隻阿柴",renamed:false,characters:"",jobs:"影帝/歌星",summary:"破鏡重圓 四年後戀愛綜藝相見",rating:4.5},
  {title:"金銀島",author:"筱九笙",renamed:false,characters:"",jobs:"",summary:"互為殺手 d姐被殺害報仇",rating:4.5},
  {title:"反重力墜落",author:"肆玥",renamed:false,characters:"",jobs:"小王總/明星",summary:"先do後愛 破鏡重圓",rating:4.5},
  {title:"一步之遙",author:"SEAHII",renamed:false,characters:"",jobs:"冰球",summary:"d沒拿金牌分手",rating:4.5},
  {title:"人性本惡",author:"Seahii",renamed:false,characters:"",jobs:"",summary:"兩世家 互相欺騙",rating:4.5},
  {title:"頭等艙",author:"Seahii",renamed:false,characters:"",jobs:"大學生",summary:"差一歲 d有錢g拐賣兒童 加州 破鏡重圓五年",rating:4.5},
  {title:"變量猜想",author:"筱九笙",renamed:false,characters:"",jobs:"",summary:"同学 d前世當兵死亡 g重生",rating:4.5},
  {title:"兔子禮帽",author:"拒絕吃蔥",renamed:false,characters:"",jobs:"魔術師/造型師",summary:"g有男友d搶過來當第三者",rating:4.5},
  {title:"生日快樂",author:"一只阿柴",renamed:false,characters:"盛陽/陳爍",jobs:"",summary:"穿越改變未來",rating:4.5},
  {title:"城北舊事",author:"我無謂的希望",renamed:false,characters:"",jobs:"律師",summary:"高中同學 d做牢g律師",rating:4.5},
  {title:"何渡佛",author:"橘子想吃麥樂雞",renamed:false,characters:"",jobs:"",summary:"古風",rating:4.5},
  {title:"違章停車",author:"安靜",renamed:false,characters:"",jobs:"交警/肖董",summary:"家族利益結婚 先婚後愛",rating:4.5},
  {title:"如果你回頭看我",author:"回鍋肉油淋雞",renamed:false,characters:"",jobs:"王總/肖總",summary:"兩人是高中同學 g暗戀d g被家人陷害",rating:4.5},
  {title:"偷運氣的人",author:"五花肉",renamed:false,characters:"",jobs:"程式設計師/美工部",summary:"同公司 g偷d運氣",rating:4.5},
  {title:"事後逃逸",author:"chiveshater",renamed:false,characters:"",jobs:"刑警/肖總",summary:"14年好友 擦槍走火 一夜do變化",rating:4.5},
  {title:"愚人天分",author:"PrimSix",renamed:false,characters:"",jobs:"籃球選手/設計師",summary:"d是g大學室友 18才認識 分開三年半",rating:4.5},
  {title:"匹諾曹",author:"為馬為馬",renamed:false,characters:"",jobs:"民宿老闆/直播主",summary:"高中同學 破鏡重圓",rating:4.5},
  {title:"21天",author:"小睡時間",renamed:false,characters:"",jobs:"大学生/作家",summary:"d暗恋g很久 先do去旅遊",rating:4.5},
  {title:"七年之仰",author:"休憩",renamed:false,characters:"",jobs:"",summary:"高中同学 g飛機失事",rating:4.5},
  {title:"我等到花兒也謝了",author:"一只阿柴",renamed:false,characters:"",jobs:"明星/娛樂公司肖總",summary:"偽金主 直掰彎",rating:4.5},
  {title:"我們面對離別的姿態",author:"一只阿柴",renamed:false,characters:"",jobs:"商/醫生",summary:"d初二g高二大宅遇見 d出國g結婚",rating:4.5},
  {title:"無主情書",author:"派對家貓",renamed:false,characters:"",jobs:"",summary:"大學同學 互相暗戀",rating:4.5},
  {title:"一不小心和醋精結婚了",author:"一枚紐扣",renamed:false,characters:"",jobs:"電腦王總/設計師",summary:"酒吧一夜情",rating:4.5},
  {title:"降雪機率",author:"隔窗",renamed:false,characters:"",jobs:"王總/金融",summary:"高中同學分開",rating:4.5},
  {title:"Crush",author:"南極赤道",renamed:false,characters:"",jobs:"律師/明星",summary:"高中同學",rating:4.5},
  {title:"此生最美的風景",author:"本人",renamed:false,characters:"",jobs:"",summary:"",rating:4.5},
  {title:"暗戀",author:"我的無謂的希望",renamed:false,characters:"",jobs:"",summary:"同學18年後在一起",rating:4.5},
  {title:"上分",author:"又似春風四月裡",renamed:false,characters:"",jobs:"電競選手/明星",summary:"",rating:4.5},
  {title:"Fall in U",author:"惜與年年",renamed:false,characters:"",jobs:"",summary:"ABO 少爺/天才 小孩",rating:4.5},
  {title:"阿司匹林",author:"隔窗",renamed:false,characters:"",jobs:"",summary:"本人 dd2018和2020穿越",rating:4.5},
  {title:"貴腐",author:"昔與年年",renamed:false,characters:"",jobs:"酒總裁/釀酒師",summary:"g分d破鏡重圓",rating:4.5},
  {title:"翻譯官",author:"筱九笙",renamed:false,characters:"",jobs:"翻譯官",summary:"破鏡重圓",rating:4.5},
  {title:"聞到你的味道",author:"",renamed:false,characters:"",jobs:"",summary:"ABO 兩個人是高中同學 學霸/校霸",rating:4.5},
  {title:"和影帝協議結婚之後",author:"故箏",renamed:false,characters:"",jobs:"影帝/學霸大學生",summary:"d影帝協議和g家破產 結婚 上節目",rating:4.5},
  {title:"NOVA",author:"南極赤道",renamed:false,characters:"",jobs:"王總/肖經理",summary:"同公司 g失憶",rating:4.5},
  {title:"肖影帝今天又多了一條家規嗎",author:"考拉",renamed:false,characters:"",jobs:"",summary:"ABO 車神/影帝 先婚後愛",rating:4.5},
  {title:"阿娜達",author:"拒絕吃蔥",renamed:false,characters:"",jobs:"潮牌經營/富二代",summary:"d髮小的未婚夫",rating:4.5},
  {title:"想你",author:"小羊",renamed:false,characters:"",jobs:"王總/肖總",summary:"分手5年g形婚骗d",rating:4.5},
  {title:"三生有幸",author:"安靜",renamed:false,characters:"",jobs:"頂流明星/影帝",summary:"先婚後愛 d避私生和g假結婚",rating:4.5},
  {title:"上位",author:"蘿蔔兔子",renamed:false,characters:"",jobs:"",summary:"三金影帝/選秀愛豆 兩人高中同學 g家破產 d暗戀9年 選秀節目相愛",rating:4.5},
  {title:"一排小號",author:"Bonsoir",renamed:false,characters:"",jobs:"頂流明星/黃牛程式設計師",summary:"因賣票相識 g因愛坐牢三年",rating:4.5},
  {title:"近墨者黑",author:"我的無謂的希望",renamed:false,characters:"",jobs:"王總前駭客/部下",summary:"d大g六歲 破鏡重圓 g臥底別公司",rating:4.5},
  {title:"高溫期",author:"PrimSix",renamed:false,characters:"",jobs:"王總/天文學家",summary:"ABO g有點自閉",rating:4.5},
  {title:"天若有情",author:"我的無謂的希望",renamed:false,characters:"",jobs:"軍人/鋼琴家",summary:"ABO d是機械心 倆人爸爸有關連",rating:4.5},
  {title:"將錯就錯",author:"一只阿柴",renamed:false,characters:"",jobs:"遊戲公司總裁/設計師",summary:"高中同學g堂姐喜歡d 重逢",rating:4.5},
  {title:"親親",author:"五花肉",renamed:false,characters:"",jobs:"",summary:"高中補習班同學 g去英國 重逢告白",rating:4.5},
  {title:"和國民偶像談戀愛",author:"叮糖",renamed:false,characters:"",jobs:"頂流/二流",summary:"g從小入演藝圈d選秀評審",rating:4.5},
  {title:"彩虹",author:"安靜",renamed:false,characters:"",jobs:"警察/醫生",summary:"g小時候被抓 懸疑",rating:4.5},
  {title:"火與燼",author:"安靜",renamed:false,characters:"",jobs:"",summary:"彩虹續集",rating:4.5},
  {title:"浪人與詩",author:"知之度",renamed:false,characters:"",jobs:"",summary:"同樂團鼓/主唱吉他",rating:4.5},
  {title:"第二次心動",author:"SEASHII",renamed:false,characters:"",jobs:"明星/媒體人",summary:"四年前分手 破鏡重回",rating:4.5},
  {title:"風林火山",author:"安靜",renamed:false,characters:"",jobs:"",summary:"特種兵雪豹",rating:4.5},
  {title:"好久不見",author:"浪花",renamed:false,characters:"",jobs:"王總/插畫家",summary:"同居室友 一夜情分開",rating:4.5},
  {title:"画情",author:"回首雲深不知處",renamed:false,characters:"",jobs:"王總/天才畫家",summary:"g小時侯救d 替身 g雙手受傷",rating:4.5},
  {title:"咬痕",author:"微風幾許",renamed:true,characters:"關珩/寧秋硯",jobs:"吸血鬼",summary:"g是d黃金血",rating:4.5},
  {title:"社交溫度",author:"卡比丘",renamed:true,characters:"宋遠旬/方昭暮",jobs:"",summary:"實驗室同學 交友軟體認識 d假裝接近 結局短",rating:4.45},
  // 4.2
  {title:"晝行流星",author:"茶山几",renamed:true,characters:"霍昇/程彥",jobs:"",summary:"d有孩子 g暗戀d 7年",rating:4.2},
  {title:"貝勃定律",author:"一顆牙疼",renamed:true,characters:"顧莑/周竟",jobs:"導演/金主",summary:"",rating:4.2},
  {title:"潘神之吻",author:"秦三見",renamed:true,characters:"周恪/方晏春",jobs:"",summary:"同公司 g信教",rating:4.2},
  {title:"發光體",author:"微風幾許",renamed:true,characters:"陸斐/舒沅",jobs:"",summary:"破鏡重圓一年",rating:4.2},
  {title:"名流",author:"江冉遺",renamed:true,characters:"陳志清/蕭林",jobs:"王總/小明星",summary:"包養成戀愛",rating:4.2},
  {title:"四面佛",author:"蘇二兩",renamed:true,characters:"原樊霄/游書朗",jobs:"王總/藥研發員",summary:"d小時遇上危險人格不好",rating:4.2},
  {title:"朗夜流光",author:"凌伊",renamed:true,characters:"周朗夜/白輝",jobs:"王總/小明星",summary:"年上 d回國報母仇 g暗戀d 3年 結尾不好",rating:4.2},
  {title:"蘭柏",author:"三秋泓",renamed:true,characters:"蔣正柏/孟蘭馳",jobs:"",summary:"g母再婚d爸 高中同學 g暗戀d多年",rating:4.2},
  {title:"你克制一點",author:"松子茶",renamed:true,characters:"段執/季書言",jobs:"大學生/醫生",summary:"g大13歲 d是侄子室友",rating:4.2},
  {title:"彩虹色暗戀",author:"引路星",renamed:true,characters:"葉尋/書辭",jobs:"",summary:"大學同學不同系 g單戀 契約假結婚",rating:4.2},
  {title:"轉學生",author:"獅子歌歌",renamed:true,characters:"裴宇/陸少航",jobs:"",summary:"兩人高中同學 後同校",rating:4.2},
  {title:"暗裡著迷",author:"獅子歌歌",renamed:true,characters:"霍𩃀霄/林馴",jobs:"王總/混混保鑣",summary:"高中同學 g受刺激啞吧",rating:4.2},
  {title:"一粒",author:"冷山就木",renamed:true,characters:"林之緒/王小栗",jobs:"",summary:"ABO 意外標記在一起",rating:4.2},
  {title:"溺酒",author:"奶口卡",renamed:true,characters:"連訣/沈庭未",jobs:"王總",summary:"ABO穿越",rating:4.2},
  {title:"愛情公園",author:"卡比丘",renamed:true,characters:"唐既明/許渭塵",jobs:"遊戲公司總裁/律師",summary:"竹馬 互相誤會不喜歡",rating:4.2},
  {title:"謝絕直男",author:"不名",renamed:false,characters:"",jobs:"刑警/民宿老闆",summary:"警察學校學長學弟 一起辦案 結尾有點潦草",rating:4.2},
  {title:"頑主",author:"吳百萬",renamed:true,characters:"陳濯/陸少珩",jobs:"影帝導演/娛樂公司老闆",summary:"非雙潔 結尾不太好",rating:4.2},
  {title:"行星公轉",author:"清明谷雨",renamed:true,characters:"霍經時/夏行星",jobs:"王總/高中生",summary:"差10歲 d在g小時候陪讀 g家破產",rating:4.2},
  {title:"初戀未遂",author:"錢塘路",renamed:true,characters:"陸周瑜/夏炎",jobs:"藝術家/策展人",summary:"十年前認識 g先暗戀",rating:4.2},
  {title:"放肆勾癮",author:"借一縷陽光路過",renamed:false,characters:"",jobs:"醫生後王總/大明星",summary:"破鏡重圓 分開5年 g車禍失憶",rating:4.2},
  {title:"野犬效應",author:"Primsix",renamed:false,characters:"",jobs:"大明星/話劇演員",summary:"先做後愛",rating:4.2},
  {title:"藏南晚星",author:"境風",renamed:true,characters:"方識攸/許南珩",jobs:"醫生/數學老師",summary:"西藏公路文",rating:4.2},
  {title:"日落大道",author:"卡比丘",renamed:true,characters:"陳泊橋/章決",jobs:"將軍上校/政要之子",summary:"高中同學 g暗戀d多年 搶救d",rating:4.2},
  {title:"磕cp掰歪了我自己",author:"青山荒野",renamed:true,characters:"",jobs:"影帝/文寫手",summary:"",rating:4.2},
  {title:"逐雲墓場",author:"今天全沒月光",renamed:true,characters:"康赭/湯於慧",jobs:"藏族/博士",summary:"康定 d冷淡",rating:4.2},
  {title:"午夜太陽",author:"Stereotpye",renamed:false,characters:"",jobs:"明星/離婚律師",summary:"dg小時候結親 d喜歡g很久了 g一開始喜歡d哥哥",rating:4.2},
  {title:"窗戶紙",author:"Nicole",renamed:false,characters:"",jobs:"研究所學生/導師",summary:"g家教d 養成 分開5年",rating:4.2},
  {title:"虛驚一場",author:"piggycat",renamed:false,characters:"",jobs:"",summary:"g姑養子/公子 g姑收養d十年",rating:4.2},
  {title:"不看月亮",author:"我與夏風很暴躁",renamed:false,characters:"",jobs:"教授/學生",summary:"g考研結婚",rating:4.2},
  {title:"經常請吃飯的哥哥",author:"南極赤道",renamed:false,characters:"宇擒顧縱",jobs:"",summary:"",rating:4.2},
  {title:"你好我辭職了",author:"廿六primsix",renamed:false,characters:"",jobs:"私人藝術館長/策展人",summary:"先P後愛",rating:4.2},
  {title:"大佬在下",author:"步飛鳥",renamed:false,characters:"",jobs:"小明星/肖總",summary:"",rating:4.2},
  {title:"素未謀面",author:"櫻雪",renamed:false,characters:"",jobs:"",summary:"代孕生雙生子 分開 g假失憶ABO",rating:4.2},
  {title:"億萬分之一的愛戀",author:"昕心心",renamed:false,characters:"",jobs:"演員",summary:"陳情令之後一點",rating:4.2},
  {title:"Sinner",author:"北方流氓",renamed:false,characters:"",jobs:"",summary:"兩個人是高中同學 兩個人都曾經進少年院",rating:4.2},
  {title:"先生先生",author:"aka你大哥",renamed:false,characters:"",jobs:"軍火商/肖總",summary:"",rating:4.2},
  {title:"你和野區都歸我",author:"筱九笙",renamed:false,characters:"",jobs:"電競選手",summary:"g先喜歡d g手受傷退役",rating:4.2},
  {title:"紙醉金迷",author:"昔與年年",renamed:false,characters:"",jobs:"王總傳企/肖總媒體",summary:"g為愛當1 最後差半年走",rating:4.2},
  {title:"私養月亮",author:"雪碧喝嗎",renamed:false,characters:"",jobs:"高中同學 影帝/肖總",summary:"前期追夫後期追妻",rating:4.2},
  {title:"相對路徑",author:"知之度",renamed:false,characters:"",jobs:"",summary:"d義父g父同性伴侶 父過逝二人相依為命 d去德國",rating:4.2},
  {title:"分手後我跟前任的cp爆火了",author:"啵嘰兔",renamed:false,characters:"",jobs:"影帝/18線明星",summary:"兩人大學同學交往分手 上綜藝",rating:4.2},
  {title:"換乘情人",author:"狐琛琛",renamed:false,characters:"",jobs:"旅遊博主",summary:"上司下屬關係",rating:4.2},
  {title:"霧都不見",author:"派對家貓",renamed:false,characters:"",jobs:"",summary:"高中同學 d爸是黑社會g爸是公安",rating:4.2},
  {title:"二手重逢",author:"重度酒精過敏患者",renamed:false,characters:"",jobs:"體院生/pub老闆",summary:"小時候見過面",rating:4.2},
  {title:"暗渡",author:"栗栗微風",renamed:false,characters:"",jobs:"",summary:"同公司 加拿大初見 破鏡重圓",rating:4.2},
  {title:"最佳損友",author:"橘子想吃麥樂雞",renamed:false,characters:"",jobs:"",summary:"從小一起長大 g暗戀d",rating:4.2},
  {title:"斤斤計較",author:"kisskissbangbang",renamed:false,characters:"",jobs:"明星/肖總",summary:"",rating:4.2},
  {title:"乘風萬里",author:"安靜",renamed:false,characters:"",jobs:"試飛員",summary:"",rating:4.2},
  {title:"他來剪月光",author:"weird",renamed:false,characters:"",jobs:"",summary:"青梅竹馬d誤以為白月光是別人 分開再愛",rating:4.2},
  {title:"桃色緋聞",author:"筱九笙",renamed:false,characters:"",jobs:"雙A 模特/肖總監",summary:"",rating:4.2},
  {title:"Rocketeer",author:"哪一天都很奇妙",renamed:false,characters:"",jobs:"",summary:"初中開始同學d暗戀很久",rating:4.2},
  {title:"談情說愛",author:"yuna0602",renamed:false,characters:"",jobs:"翻譯官",summary:"澳洲認識 破鏡重圓",rating:4.2},
  {title:"起落無恙",author:"曾經很有趣",renamed:false,characters:"",jobs:"遊戲策劃/空服人員",summary:"大同學弟學長 分手8年破鏡重圓",rating:4.2},
  {title:"被偷走的那六年",author:"阿戰愛上了阿博",renamed:false,characters:"",jobs:"",summary:"分手g車禍失憶 短篇",rating:4.2},
  {title:"老闆我要準時下班",author:"PrimSix",renamed:false,characters:"",jobs:"王總珠寶/同公司總監",summary:"gd樓上下鄰居 g到d公司",rating:4.2},
  {title:"偏偏喜歡你",author:"墨書白",renamed:false,characters:"",jobs:"王總/設計師",summary:"d包養g g雙性生子",rating:4.2},
  {title:"旅客名單",author:"HeadsUp",renamed:false,characters:"",jobs:"機長/飯店主管",summary:"高中同學分開",rating:4.2},
  {title:"我的愛只能給你",author:"CHEN",renamed:false,characters:"",jobs:"總裁/設計師",summary:"大學前後輩 d分g 破鏡重圓",rating:4.2},
  {title:"同等回報",author:"拒絕吃䓤",renamed:false,characters:"",jobs:"媒體總/小歌星",summary:"先p後愛",rating:4.2},
  {title:"易燃易爆炸",author:"南極赤道",renamed:false,characters:"",jobs:"",summary:"交往5年分手4年 d去當兵g沒有聲音",rating:4.2},
  {title:"葡萄成熟時",author:"一只阿柴",renamed:false,characters:"",jobs:"吉他手/設計師",summary:"青梅竹馬",rating:4.2},
  {title:"悄悄是心上的肖肖",author:"沐汐",renamed:false,characters:"",jobs:"",summary:"ABO 大學先後期",rating:4.2},
  {title:"結婚指南",author:"Bonsoir",renamed:false,characters:"",jobs:"大廚/藝術研究生",summary:"冰島認識 美國假結婚後愛",rating:4.2},
  {title:"不會愛",author:"紫煞陌瞳",renamed:false,characters:"",jobs:"同公司總經理",summary:"g暗戀d 結婚離婚復婚",rating:4.2},
  {title:"你不知道的事",author:"安靜",renamed:false,characters:"",jobs:"明星/醫生",summary:"在韓國醫院認識 分手3年",rating:4.2},
  {title:"你的名字我的榮光",author:"筱九笙",renamed:false,characters:"",jobs:"消防員/微表情心理師",summary:"",rating:4.2},
  {title:"假如年少有為",author:"顏顏兔",renamed:false,characters:"",jobs:"頂流明星/娛樂平台CEO",summary:"g奶奶撿回d 一起長大 曾分手d假結婚",rating:4.2},
  {title:"七世情緣",author:"我的無謂的希望",renamed:false,characters:"",jobs:"",summary:"七世的故事 第八世陳情",rating:4.2},
  {title:"不說出的溫柔",author:"我的無謂的希望",renamed:false,characters:"",jobs:"頂流/生活助理經理人",summary:"雙重人格",rating:4.2},
  {title:"戎寵",author:"晴哥哥不是晴格格",renamed:false,characters:"",jobs:"軍人",summary:"兩人軍人後都退役",rating:4.2},
  {title:"海底",author:"安靜",renamed:false,characters:"",jobs:"",summary:"會讀心術的警察/會徵表情的顧問",rating:4.2},
  {title:"包養協議",author:"休憩",renamed:false,characters:"",jobs:"王總/明星",summary:"先包養後相愛",rating:4.2},
  {title:"愛情萬歲",author:"派對家貓",renamed:false,characters:"",jobs:"大學生/研究員",summary:"短文 g假結婚",rating:4.2},
  {title:"如果我是替身你會愛我嗎",author:"黎不白",renamed:false,characters:"",jobs:"明星/設計師",summary:"ABO d搞錯人替身 g生子離開",rating:4.2},
  {title:"百分百契合",author:"休憩",renamed:false,characters:"",jobs:"王總摩托車手/生醫博士",summary:"ABO g報仇",rating:4.2},
  {title:"冷石頭",author:"四維稜鏡",renamed:true,characters:"陳歲聿/虞景",jobs:"",summary:"偽g科 破鏡重圓 分開5年 內容很多交待不清",rating:4.2},
  {title:"誤入歧途",author:"EvieChi",renamed:true,characters:"應晏/沈知遇",jobs:"倫敦CEO",summary:"",rating:4.2},
  {title:"借吻",author:"松子茶",renamed:true,characters:"岑南/梁沐秋",jobs:"律師/編劇",summary:"破鏡重圓分七年 d到美國被父母軟禁",rating:4.2},
  {title:"夜裡無星",author:"安靜安靜聽我",renamed:false,characters:"",jobs:"",summary:"中篇 娛樂圈 破鏡重回 練習生談戀愛 分手六年",rating:4.2},
  {title:"一覺醒來，我變成了妖艷賤貨",author:"木瓜黃",renamed:false,characters:"",jobs:"",summary:"穿書豪門世家",rating:4.2},
  // 4.0
  {title:"情竇亂開",author:"薪費復蘇",renamed:true,characters:"程靄/盛嶢",jobs:"",summary:"短篇 公司上下屬",rating:4.0},
  {title:"偷心計劃",author:"借一縷陽光路過",renamed:false,characters:"",jobs:"王總/鋼琴家",summary:"d為利益結婚 g單戀d",rating:4.0},
  {title:"楞次定律",author:"Stereotype",renamed:false,characters:"",jobs:"教授/學生",summary:"",rating:4.0},
  {title:"買單",author:"周持",renamed:false,characters:"",jobs:"王總/櫃哥",summary:"g第一天上班碰到d 甜短文",rating:4.0},
  {title:"熱戀三分鐘",author:"小睡時間",renamed:false,characters:"",jobs:"",summary:"ABO E/A 把g變成O g結婚",rating:4.0},
  {title:"立冬之前",author:"子衿",renamed:false,characters:"",jobs:"",summary:"出軌文 d最後逃婚",rating:4.0},
  {title:"普通關係",author:"籐原靜香",renamed:false,characters:"",jobs:"雙演員",summary:"尾太好",rating:4.0},
  {title:"換季",author:"哪一天都很奇妙",renamed:false,characters:"",jobs:"王總/過氣明星",summary:"包養關係",rating:4.0},
  {title:"我在選秀節目談戀愛",author:"啵唧兔",renamed:false,characters:"",jobs:"頂流導師/學員",summary:"d知道g很久 為g當導師",rating:4.0},
  {title:"彩券",author:"半宿",renamed:false,characters:"",jobs:"王總/甜點師",summary:"先婚後愛",rating:4.0},
  {title:"心跳定律",author:"jughead",renamed:false,characters:"",jobs:"游泳選手/畫家",summary:"心情問題",rating:4.0},
  {title:"王牌公館",author:"Jughead",renamed:false,characters:"",jobs:"王總/男公關",summary:"",rating:4.0},
  {title:"涼風有信",author:"重度酒精過敏患者",renamed:false,characters:"",jobs:"醫生",summary:"互為醫生 雙方父母認識有婚約 ABO",rating:4.0},
  {title:"哥哥再愛我一次",author:"橘子想吃麥旋風",renamed:false,characters:"",jobs:"明星/經紀人",summary:"雙方父母結婚 短篇",rating:4.0},
  {title:"遠在咫尺",author:"花間醉",renamed:false,characters:"",jobs:"",summary:"高中同學 g從小受舅騷擾 分手六年破鏡重圓",rating:4.0},
  {title:"無人之境",author:"野球兔",renamed:false,characters:"",jobs:"小明星/肖總",summary:"包養關係 爛尾",rating:4.0},
  {title:"孤獨的人",author:"一毛錢",renamed:false,characters:"",jobs:"律師/律師",summary:"g學長介紹和d同公司",rating:4.0},
  {title:"拜託抽個空結個婚",author:"不沾醬",renamed:false,characters:"",jobs:"建築公司王總/大學助教",summary:"為了買房子",rating:4.0},
  {title:"非池中物",author:"王那個耶啵超甜",renamed:false,characters:"",jobs:"傳媒公司王總/明星",summary:"",rating:4.0},
  {title:"Estate",author:"不遇",renamed:false,characters:"",jobs:"明星/設計師",summary:"分開後設計師",rating:4.0},
  {title:"糟糠之夫",author:"老浪狗",renamed:false,characters:"",jobs:"",summary:"收養關係 中間虐",rating:4.0},
  {title:"聽候差遣",author:"Piggycat",renamed:false,characters:"",jobs:"",summary:"五年後破鏡重圓",rating:4.0},
  {title:"怦然心動",author:"晴哥哥不是晴格格",renamed:false,characters:"",jobs:"實習醫生/指導醫生",summary:"",rating:4.0},
  {title:"白切黑黑切白",author:"",renamed:false,characters:"",jobs:"王董/明星",summary:"小時候曾在天台上有了感情後來d包養g",rating:4.0},
  {title:"我們結婚了",author:"木栀夏夏夏",renamed:false,characters:"",jobs:"明星/設計師",summary:"兩人參加真人秀相識相愛",rating:4.0},
  {title:"積雨雲",author:"快落小元",renamed:false,characters:"",jobs:"",summary:"高中生體育班/學霸 ABO",rating:4.0},
  {title:"匿愛",author:"沐汐",renamed:false,characters:"",jobs:"素人經理/明星",summary:"兩人大學同學 ABO 生了琑兒戎兒",rating:4.0},
  {title:"你的無人機掉了",author:"又似春風四月裡",renamed:false,characters:"",jobs:"明星/攝影師",summary:"代拍 短篇",rating:4.0},
  {title:"最佳情人",author:"叮糖",renamed:false,characters:"",jobs:"明星/明星",summary:"因下雪認識 偷來往",rating:4.0},
  {title:"奢寵",author:"睛哥哥不是晴格格",renamed:false,characters:"",jobs:"大公司總裁/自創業總裁",summary:"酒吧認識",rating:4.0},
  {title:"擅釣為師",author:"望燈就是省油的燈",renamed:false,characters:"",jobs:"大公司總裁私生子/超模",summary:"",rating:4.0},
  {title:"結婚沒有紀念日",author:"JYcibx",renamed:false,characters:"",jobs:"霸總/明星",summary:"青梅竹馬",rating:4.0},
  {title:"熱浪",author:"Tomorrow3",renamed:false,characters:"",jobs:"賽車手/明星",summary:"gg先單戀dd後愛上",rating:4.0},
  {title:"綠茶攻略",author:"我不會拍照欸",renamed:false,characters:"",jobs:"",summary:"兩個人先訂婚 gg用計追dd",rating:4.0},
  {title:"對面叔叔是爸爸",author:"17",renamed:false,characters:"",jobs:"影帝/小明星",summary:"簽了契約在一起g懷孕離開d 劇組復合",rating:4.0},
  {title:"重慶以北",author:"北方流氓",renamed:false,characters:"",jobs:"",summary:"高中同學 後來一起去北京",rating:4.0},
  {title:"低等動物",author:"小羊",renamed:false,characters:"",jobs:"甜品師/明星",summary:"g想去香港自殺 買了d 交往",rating:4.0},
  {title:"反派",author:"花神在上",renamed:false,characters:"",jobs:"王總/空道大哥",summary:"gg穿到書中",rating:4.0},
  {title:"匿名離婚",author:"峪欽",renamed:false,characters:"",jobs:"王總/肖總",summary:"離婚後相愛ABO",rating:4.0},
  {title:"點石成金",author:"我的無謂的希望",renamed:false,characters:"",jobs:"投顧公司新入職/上司",summary:"d有女友g是上司",rating:4.0},
  {title:"獅子心",author:"溜言非語",renamed:false,characters:"",jobs:"總裁/小明星",summary:"包養合約 d一見鍾情",rating:4.0},
  {title:"密州出獵",author:"我的無謂的希望",renamed:false,characters:"",jobs:"官二代/紅三代",summary:"小時候一起生活",rating:4.0},
  {title:"拾年",author:"黎不白",renamed:false,characters:"",jobs:"影帝/退圈",summary:"兩人同一公司一起入圈 d被陷害g犧牲",rating:4.0},
  {title:"倦鳥知返",author:"失靈",renamed:false,characters:"",jobs:"醫生/律師",summary:"四年前交往分手 d媽反對g生病",rating:4.0},
  {title:"你不知道的事",author:"回鍋肉油淋雞",renamed:false,characters:"",jobs:"明星/賽車模型設計師",summary:"五年前交往分手 破鏡重圓",rating:4.0},
  {title:"離婚正計時",author:"拒絕吃䓤",renamed:false,characters:"",jobs:"",summary:"ABO假結婚",rating:4.0},
  {title:"竹馬從天降",author:"又似春風四月裡",renamed:false,characters:"",jobs:"王總/肖總",summary:"父母是好朋友 小時一起長大 g先發現離開六年",rating:4.0},
  {title:"余香",author:"藍尋",renamed:false,characters:"",jobs:"賽車手/學生",summary:"高中同學",rating:4.0},
  {title:"我管你叫什麼名字",author:"一只阿柴",renamed:false,characters:"",jobs:"體院生/美院生",summary:"互換靈魂 直掰彎",rating:4.0},
  {title:"和頂流明星結婚了",author:"",renamed:false,characters:"",jobs:"頂流/二流明星",summary:"d從小喜歡g",rating:4.0},
  {title:"用盡我的一切奔向你",author:"安靜",renamed:false,characters:"",jobs:"王總/警察",summary:"g姐被d哥害",rating:4.0},
  {title:"七年之癢",author:"一肖的死忠",renamed:false,characters:"",jobs:"明星",summary:"d說分手後復合",rating:4.0},
  {title:"平淡生活的刺",author:"私令",renamed:false,characters:"",jobs:"明星",summary:"g退圈憂鬱症 破鏡重圓 前好後不順",rating:4.0},
  {title:"是福不是禍",author:"一只阿柴",renamed:false,characters:"",jobs:"明星/攝影師",summary:"g從攻變受",rating:4.0},
  {title:"意外同居事件",author:"一只阿柴",renamed:false,characters:"",jobs:"街舞/設計師",summary:"疫情被迫關在一起",rating:4.0},
  {title:"是以見放",author:"一支阿柴",renamed:false,characters:"",jobs:"賽車手/康復治療師",summary:"g是d姐夫",rating:4.0},
  // 3.8
  {title:"頑石",author:"reinhard",renamed:true,characters:"戚守麟/池焱",jobs:"金主關係",summary:"前面很好看後面亂七八糟",rating:3.8},
  {title:"順理成髒",author:"墨迹奶泡",renamed:false,characters:"",jobs:"調酒員/服裝設計師",summary:"偽骨科 中間拖 結束差",rating:3.8},
  {title:"反客為主",author:"矮力星",renamed:false,characters:"",jobs:"明星",summary:"中間有類似227",rating:3.8},
  {title:"心頭血",author:"17",renamed:false,characters:"",jobs:"",summary:"小時候認識 g有雙胞胎d d替身",rating:3.8},
  {title:"我的先生有點怪",author:"叮糖",renamed:false,characters:"",jobs:"明星/肖總",summary:"假結婚真戀愛",rating:3.8},
  {title:"不軌",author:"敬謙君",renamed:false,characters:"",jobs:"",summary:"大學同學 d暗戀很久",rating:3.8},
  {title:"觸手可及",author:"叮糖",renamed:false,characters:"",jobs:"模特/公司主管",summary:"g結婚遇d離婚 分手後復合",rating:3.8},
  {title:"讓他降落",author:"17",renamed:false,characters:"",jobs:"二線明星/肖總包養",summary:"追夫火",rating:3.8},
  {title:"你別動我槍",author:"颯颯颯颯公子",renamed:false,characters:"",jobs:"特種兵/明星",summary:"虎頭蛇尾",rating:3.8},
  {title:"包辦婚姻",author:"是甜的水蜜桃",renamed:false,characters:"",jobs:"上校/管理所 ABO",summary:"",rating:3.8},
  {title:"入心",author:"揣著兔子的獅子",renamed:false,characters:"",jobs:"賽車手/設計師",summary:"先婚後愛",rating:3.8},
  {title:"鳳棲梧",author:"",renamed:false,characters:"",jobs:"王爺/公子",summary:"先婚後愛 古",rating:3.8},
  {title:"不具名行星",author:"拒絕吃蔥",renamed:false,characters:"",jobs:"韓國跳舞/肖總",summary:"先做後愛",rating:3.8},
  {title:"小偷玫瑰",author:"北方流氓",renamed:false,characters:"",jobs:"修車/警察",summary:"火車上遇到 十年交情",rating:3.8},
  {title:"我和大佬結婚後",author:"銅錢橋",renamed:false,characters:"",jobs:"",summary:"王總/小明星 g小時候救過d ABO",rating:3.8},
  {title:"貪歡",author:"橘子想吃麥旋風",renamed:false,characters:"",jobs:"特種軍人/頂流",summary:"小時g收留過d d入伍回去當g保鑣",rating:3.8},
  {title:"妹妹你CP正主的男朋友是我",author:"",renamed:false,characters:"",jobs:"明星/設計師",summary:"妹妹喜歡dd",rating:3.8},
  // 3.5 and below
  {title:"退婚吧王導師",author:"兔子愛吃肉",renamed:false,characters:"",jobs:"",summary:"ABO",rating:3.0},
  {title:"分手后王總裁後悔了",author:"",renamed:false,characters:"",jobs:"王總/明星肖",summary:"五年合約 父母是仇人",rating:3.0},
  {title:"所以和討厭的人結婚了",author:"糯米盒子",renamed:false,characters:"",jobs:"",summary:"契約結婚後相愛ABO",rating:3.5},
  {title:"愛情的模樣",author:"豬貓",renamed:false,characters:"",jobs:"明星/退圈明星",summary:"短篇",rating:3.5},
  {title:"我和影帝結婚了",author:"",renamed:false,characters:"",jobs:"影帝/三流明星",summary:"雙方爺爺認識",rating:3.5},
  {title:"愛情神話",author:"piggycatt",renamed:false,characters:"",jobs:"手辦店老闆/AI設計人",summary:"g看小會吐 d追g",rating:3.5},
  {title:"替身愛人",author:"17",renamed:false,characters:"",jobs:"",summary:"d當g金主替身喜歡的人 換眼睛",rating:3.5},
  {title:"騙了個A當老公",author:"",renamed:false,characters:"",jobs:"總裁/小明星",summary:"為了奶奶結婚 g騙d是A",rating:3.5},
  {title:"沉溺",author:"沉香",renamed:false,characters:"",jobs:"王總/經理",summary:"破鏡g家破產和d分手 爛尾",rating:3.5},
  {title:"忽然之間",author:"TinSunset",renamed:false,characters:"",jobs:"總裁/醫生",summary:"先婚後愛",rating:3.5},
  {title:"陰差陽錯",author:"貳拾伍",renamed:false,characters:"",jobs:"警察/醫生ABO",summary:"雙胞胎",rating:3.5},
  {title:"你是我的旅程",author:"叮糖",renamed:false,characters:"",jobs:"警察/記者",summary:"兩人五年前交往d被g分手",rating:3.5},
  {title:"千杯不醉",author:"花間醉",renamed:false,characters:"",jobs:"酒吧老闆/駐唱歌手",summary:"",rating:3.5},
  {title:"漂亮哥哥",author:"蘇眉",renamed:false,characters:"",jobs:"",summary:"破鏡重圓",rating:3.5},
  {title:"他夏了夏天",author:"",renamed:false,characters:"",jobs:"",summary:"超短篇 大一/大三",rating:3.5},
  {title:"為戰而來",author:"白夜伶伶",renamed:false,characters:"",jobs:"電競選手/心理資詢師",summary:"爛尾",rating:3.5},
  {title:"甜向標記",author:"荔枝牛奶",renamed:false,characters:"",jobs:"",summary:"ABO g是O以為d是O買了",rating:3.5},
  {title:"冷泡綠茶",author:"NMKD",renamed:false,characters:"",jobs:"頂流/小糊咖 ABO",summary:"g陷害d在一起",rating:3.5},
  {title:"被偷走的那七年",author:"黎不白",renamed:false,characters:"",jobs:"影帝-頂流",summary:"破鏡重圓 d有病",rating:3.5},
  {title:"同床異夢",author:"我不會拍照",renamed:false,characters:"",jobs:"富二代歌手/演員",summary:"假結婚真愛",rating:3.5},
  {title:"當生米煮成粥",author:"黎不白",renamed:false,characters:"",jobs:"",summary:"先婚後愛ABO生子",rating:3.5},
  {title:"帶球真的be可以順利逃跑嘛",author:"兔子愛吃肉",renamed:false,characters:"",jobs:"頂流/小少爺",summary:"先有再婚 dg被下藥ABO",rating:3.5},
  {title:"擦肩",author:"派對家貓",renamed:false,characters:"",jobs:"王總/操盤手",summary:"",rating:3.5},
  {title:"北海有雪",author:"時韞程",renamed:true,characters:"陳熠池/江宜",jobs:"",summary:"頭還好結尾很不好",rating:3.5},
];

const STORAGE_KEY = "bxw_novels_v1";

function getRatingColor(r) {
  if (r >= 4.6) return "#9333ea";
  if (r >= 4.5) return "#2563eb";
  if (r >= 4.2) return "#059669";
  if (r >= 4.0) return "#d97706";
  if (r >= 3.8) return "#dc2626";
  return "#6b7280";
}

function getRatingLabel(r) {
  if (r >= 4.6) return "神作";
  if (r >= 4.5) return "佳作";
  if (r >= 4.2) return "不錯";
  if (r >= 4.0) return "還好";
  if (r >= 3.8) return "普通";
  return "不推";
}

const RATING_OPTIONS = [4.6, 4.5, 4.45, 4.2, 4.0, 3.8, 3.5, 3.0];

export default function App() {
  const [novels, setNovels] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.length > 0) return parsed;
      }
    } catch {}
    return SEED.map((n, i) => ({ ...n, id: i + 1 }));
  });

  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rating");
  const [detail, setDetail] = useState(null);
  const [editingRating, setEditingRating] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", author: "", renamed: false, characters: "", jobs: "", summary: "", rating: 4.5 });
  const titleRef = useRef(null);

  // Save on every change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(novels)); } catch {}
  }, [novels]);

  // Focus title when add form opens
  useEffect(() => {
    if (showAdd && titleRef.current) setTimeout(() => titleRef.current.focus(), 50);
  }, [showAdd]);

  const filtered = novels
    .filter(n => {
      const q = search.toLowerCase();
      const m = !q || [n.title, n.author, n.summary, n.characters, n.jobs].some(s => s.toLowerCase().includes(q));
      const rb = ratingFilter === "all" ? true
        : ratingFilter === "4.6" ? n.rating >= 4.6
        : ratingFilter === "4.5" ? n.rating >= 4.5 && n.rating < 4.6
        : ratingFilter === "4.2" ? n.rating >= 4.2 && n.rating < 4.5
        : ratingFilter === "4.0" ? n.rating >= 4.0 && n.rating < 4.2
        : n.rating < 4.0;
      return m && rb;
    })
    .sort((a, b) => sortBy === "rating" ? b.rating - a.rating : a.title.localeCompare(b.title, "zh-Hant"));

  const total = novels.length;
  const counts = {
    "4.6": novels.filter(n => n.rating >= 4.6).length,
    "4.5": novels.filter(n => n.rating >= 4.5 && n.rating < 4.6).length,
    "4.2": novels.filter(n => n.rating >= 4.2 && n.rating < 4.5).length,
    "4.0": novels.filter(n => n.rating >= 4.0 && n.rating < 4.2).length,
    "low": novels.filter(n => n.rating < 4.0).length,
  };

  function addNovel() {
    if (!form.title.trim()) return;
    const newOne = { ...form, title: form.title.trim(), id: Date.now() };
    setNovels(prev => [newOne, ...prev]);
    setForm({ title: "", author: "", renamed: false, characters: "", jobs: "", summary: "", rating: 4.5 });
    setShowAdd(false);
  }

  function deleteNovel(id) {
    setNovels(prev => prev.filter(n => n.id !== id));
    setDetail(null);
  }

  function changeRating(id, r) {
    setNovels(prev => prev.map(n => n.id === id ? { ...n, rating: r } : n));
    setDetail(prev => prev ? { ...prev, rating: r } : prev);
    setEditingRating(false);
  }

  const S = {
    page: { background: "#0c0818", minHeight: "100vh", color: "#e2d9f3", fontFamily: "system-ui, 'Noto Sans TC', sans-serif" },
    header: { background: "linear-gradient(180deg,#1a0d30 0%,#120820 100%)", borderBottom: "1px solid #2d1f4a", padding: "16px 16px 12px", position: "sticky", top: 0, zIndex: 50 },
    row: { display: "flex", alignItems: "center", gap: 8 },
    title: { margin: 0, fontSize: 18, fontWeight: 700, color: "#c084fc", letterSpacing: 1, flex: 1 },
    addBtn: { background: "#7c3aed", border: "none", color: "#fff", borderRadius: 10, padding: "8px 16px", fontSize: 14, fontWeight: 600, cursor: "pointer" },
    pill: (active) => ({ background: active ? "#7c3aed" : "#1e1235", border: `1px solid ${active ? "#9333ea" : "#3b2a5a"}`, color: active ? "#fff" : "#a78bca", borderRadius: 20, padding: "4px 12px", fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }),
    input: { width: "100%", background: "#1a0d30", border: "1px solid #3b2a5a", borderRadius: 9, color: "#e2d9f3", padding: "9px 12px", fontSize: 14, outline: "none", boxSizing: "border-box" },
    card: { background: "#150d25", border: "1px solid #2d1f4a", borderRadius: 12, padding: "12px 14px", cursor: "pointer", transition: "border-color .15s" },
    badge: (r) => ({ background: getRatingColor(r), color: "#fff", fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 10, flexShrink: 0 }),
    overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 100, padding: "0 0 0 0" },
    sheet: { background: "#1a0d30", border: "1px solid #3b2a5a", borderRadius: "18px 18px 0 0", width: "100%", maxWidth: 500, maxHeight: "90vh", overflowY: "auto", padding: "20px 20px 32px" },
    label: { fontSize: 12, color: "#9370bb", display: "block", marginBottom: 5 },
    ratingBtn: (r, sel) => ({ padding: "7px 0", borderRadius: 9, border: sel ? "2px solid #fff" : "none", background: getRatingColor(r), color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 13, flex: 1, textAlign: "center" }),
    statBadge: (color) => ({ background: "#150d25", border: `1px solid ${color}50`, borderRadius: 8, padding: "3px 10px", fontSize: 11, display: "flex", gap: 6, alignItems: "center" }),
  };

  return (
    <div style={S.page}>
      {/* HEADER */}
      <div style={S.header}>
        <div style={{ ...S.row, marginBottom: 10 }}>
          <h1 style={S.title}>博肖文書單 📚</h1>
          <span style={{ fontSize: 12, color: "#6b4f8a", marginRight: 4 }}>共 {total} 本</span>
          <button style={S.addBtn} onClick={() => setShowAdd(true)}>＋ 新增</button>
        </div>
        {/* stats pills */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
          {[
            ["全部", "all", "#6b4f8a"],
            [`神作 ${counts["4.6"]}`, "4.6", "#9333ea"],
            [`佳作 ${counts["4.5"]}`, "4.5", "#2563eb"],
            [`不錯 ${counts["4.2"]}`, "4.2", "#059669"],
            [`還好 ${counts["4.0"]}`, "4.0", "#d97706"],
            [`其他 ${counts["low"]}`, "low", "#6b7280"],
          ].map(([label, val, color]) => (
            <button key={val} style={{ ...S.pill(ratingFilter === val), borderColor: ratingFilter === val ? color : "#3b2a5a", color: ratingFilter === val ? "#fff" : color }} onClick={() => setRatingFilter(val)}>{label}</button>
          ))}
        </div>
        {/* search + sort */}
        <div style={{ ...S.row }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="搜尋書名 作者 標籤..." style={{ ...S.input, flex: 1 }} />
          <button style={S.pill(false)} onClick={() => setSortBy(s => s === "rating" ? "title" : "rating")}>
            {sortBy === "rating" ? "評分↓" : "書名↑"}
          </button>
        </div>
        {filtered.length !== total && <div style={{ fontSize: 11, color: "#6b4f8a", marginTop: 6 }}>顯示 {filtered.length} / {total} 本</div>}
      </div>

      {/* LIST */}
      <div style={{ padding: "10px 12px 80px" }}>
        {filtered.map(n => (
          <div key={n.id} style={{ ...S.card, marginBottom: 7 }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "#5b3f8a"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "#2d1f4a"}
            onClick={() => { setDetail(n); setEditingRating(false); }}>
            <div style={{ ...S.row }}>
              <span style={S.badge(n.rating)}>{n.rating}</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#e2d9f3", flex: 1, lineHeight: 1.3 }}>{n.title}</span>
              {n.renamed && <span style={{ fontSize: 10, color: "#6b4f8a", background: "#1e1235", padding: "2px 6px", borderRadius: 6, flexShrink: 0 }}>換頭</span>}
            </div>
            {(n.author || n.jobs) && (
              <div style={{ fontSize: 11, color: "#6b4f8a", marginTop: 5, display: "flex", gap: 8 }}>
                {n.author && <span>{n.author}</span>}
                {n.jobs && <span style={{ color: "#4b3060" }}>· {n.jobs}</span>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* DETAIL SHEET */}
      {detail && (
        <div style={S.overlay} onClick={() => setDetail(null)}>
          <div style={S.sheet} onClick={e => e.stopPropagation()}>
            <div style={{ ...S.row, marginBottom: 14 }}>
              <h2 style={{ margin: 0, fontSize: 17, color: "#e2d9f3", flex: 1 }}>{detail.title}</h2>
              <button onClick={() => setDetail(null)} style={{ background: "none", border: "none", color: "#6b4f8a", fontSize: 22, cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>
            <div style={{ ...S.row, gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <span style={{ ...S.badge(detail.rating), fontSize: 14, padding: "4px 12px" }}>★ {detail.rating}</span>
              <span style={{ background: "#1e1235", color: getRatingColor(detail.rating), border: `1px solid ${getRatingColor(detail.rating)}50`, padding: "4px 10px", borderRadius: 10, fontSize: 13 }}>{getRatingLabel(detail.rating)}</span>
              {detail.renamed && <span style={{ background: "#1e1235", color: "#6b4f8a", border: "1px solid #3b2a5a", padding: "4px 10px", borderRadius: 10, fontSize: 12 }}>換頭文</span>}
            </div>
            {detail.author && <div style={{ marginBottom: 8 }}><span style={{ color: "#6b4f8a", fontSize: 12 }}>作者 </span><span style={{ color: "#c084fc" }}>{detail.author}</span></div>}
            {detail.characters && <div style={{ marginBottom: 8 }}><span style={{ color: "#6b4f8a", fontSize: 12 }}>主角 </span><span style={{ color: "#e2d9f3", fontSize: 13 }}>{detail.characters}</span></div>}
            {detail.jobs && <div style={{ marginBottom: 8 }}><span style={{ color: "#6b4f8a", fontSize: 12 }}>職業 </span><span style={{ color: "#e2d9f3", fontSize: 13 }}>{detail.jobs}</span></div>}
            {detail.summary && (
              <div style={{ background: "#0c0818", borderRadius: 10, padding: "10px 12px", marginBottom: 14 }}>
                <p style={{ margin: 0, color: "#c8b4e0", fontSize: 13, lineHeight: 1.7 }}>{detail.summary}</p>
              </div>
            )}

            {/* Change rating */}
            {editingRating ? (
              <div style={{ marginBottom: 14 }}>
                <div style={S.label}>選擇新評分</div>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {RATING_OPTIONS.map(r => (
                    <button key={r} style={S.ratingBtn(r, detail.rating === r)} onClick={() => changeRating(detail.id, r)}>{r}</button>
                  ))}
                </div>
              </div>
            ) : null}

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setEditingRating(v => !v)}
                style={{ flex: 1, padding: "10px 0", borderRadius: 10, border: "1px solid #3b2a5a", background: "none", color: "#c084fc", cursor: "pointer", fontSize: 14 }}>
                {editingRating ? "取消" : "✏️ 改評分"}
              </button>
              <button onClick={() => deleteNovel(detail.id)}
                style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: "#2d0f0f", color: "#f87171", cursor: "pointer", fontSize: 14 }}>
                刪除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD SHEET */}
      {showAdd && (
        <div style={S.overlay} onClick={() => setShowAdd(false)}>
          <div style={S.sheet} onClick={e => e.stopPropagation()}>
            <div style={{ ...S.row, marginBottom: 16 }}>
              <h2 style={{ margin: 0, fontSize: 16, color: "#c084fc", flex: 1 }}>新增一本書</h2>
              <button onClick={() => setShowAdd(false)} style={{ background: "none", border: "none", color: "#6b4f8a", fontSize: 22, cursor: "pointer" }}>×</button>
            </div>

            <label style={S.label}>書名 *</label>
            <input ref={titleRef} value={form.title} onChange={e => setForm(p => ({...p, title: e.target.value}))}
              onKeyDown={e => e.key === "Enter" && addNovel()}
              placeholder="例：有名" style={{ ...S.input, marginBottom: 12 }} />

            <label style={S.label}>作者</label>
            <input value={form.author} onChange={e => setForm(p => ({...p, author: e.target.value}))}
              placeholder="例：木更木更" style={{ ...S.input, marginBottom: 12 }} />

            <label style={S.label}>主角名（原書名）</label>
            <input value={form.characters} onChange={e => setForm(p => ({...p, characters: e.target.value}))}
              placeholder="例：梁漁/許驚蟄" style={{ ...S.input, marginBottom: 12 }} />

            <label style={S.label}>職業</label>
            <input value={form.jobs} onChange={e => setForm(p => ({...p, jobs: e.target.value}))}
              placeholder="例：影帝/視帝" style={{ ...S.input, marginBottom: 12 }} />

            <label style={S.label}>簡介</label>
            <input value={form.summary} onChange={e => setForm(p => ({...p, summary: e.target.value}))}
              placeholder="例：契約營業假戲真做" style={{ ...S.input, marginBottom: 14 }} />

            <label style={S.label}>評分</label>
            <div style={{ display: "flex", gap: 5, marginBottom: 14, flexWrap: "wrap" }}>
              {RATING_OPTIONS.map(r => (
                <button key={r} style={{ ...S.ratingBtn(r, form.rating === r), flex: "none", padding: "7px 12px" }} onClick={() => setForm(p => ({...p, rating: r}))}>{r}</button>
              ))}
            </div>

            <div style={{ ...S.row, marginBottom: 16 }}>
              <input type="checkbox" id="ren" checked={form.renamed} onChange={e => setForm(p => ({...p, renamed: e.target.checked}))} />
              <label htmlFor="ren" style={{ color: "#9370bb", fontSize: 13, cursor: "pointer" }}>換頭文（主角名被改過）</label>
            </div>

            <button onClick={addNovel} style={{ ...S.addBtn, width: "100%", padding: "12px 0", fontSize: 15, borderRadius: 12 }}>
              ＋ 加入書單
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
