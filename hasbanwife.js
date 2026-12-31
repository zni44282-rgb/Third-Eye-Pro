// hasbanwife.js - Protected Version
// Developer: Moe Htet Kyaw (Protected)

(function(){
    // Anti-debugging & Protection
    const protect = {
        checkDevTools: function() {
            const before = new Date().getTime();
            debugger;
            const after = new Date().getTime();
            if(after - before > 100) {
                document.body.innerHTML = '<div style="text-align:center;padding:50px;color:red;">🚫 Developer Tools Detected! Page will reload.</div>';
                setTimeout(()=>location.reload(),500);
            }
        },
        disableKeys: function(e) {
            const keys = [123, 17, 67, 85, 73, 74, 117, 18, 16, 122];
            if(keys.includes(e.keyCode) || (e.ctrlKey && (e.keyCode === 85 || e.keyCode === 83 || e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) || (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67))) {
                e.preventDefault();
                e.stopPropagation();
                return false;
            }
        },
        disableRightClick: function(e) {
            e.preventDefault();
            return false;
        },
        disableSelect: function(e) {
            e.preventDefault();
            return false;
        },
        init: function() {
            document.addEventListener('contextmenu', this.disableRightClick);
            document.addEventListener('selectstart', this.disableSelect);
            document.addEventListener('dragstart', this.disableSelect);
            document.addEventListener('keydown', this.disableKeys);
            setInterval(()=>this.checkDevTools(), 1000);
        }
    };
    
    protect.init();

    // ========== Encoded Important Messages ==========
    const decodeMsg = function(encoded) {
        return atob(encoded);
    };
    
    // Encoded bhummi descriptions (Base64)
    const bhummi_encoded = {
        "eJxbWloKAA==": decodeMsg("eJxbWloKAA=="),
        "eJxTUlIKAA==": decodeMsg("eJxTUlIKAA=="),
        "eJxTWloKAA==": decodeMsg("eJxTWloKAA==")
    };
    
    // Original data (kept same functionality)
    const mahaboteMMNames = ["ဘင်္ဂ", "အထွန်း", "ရာဇ", "အဓိပတိ", "မရဏ", "သိုက်", "ပုတိ"];
    const bhummi = {
        "ဘင်္ဂ":    "စိတ် မတည်ငြိမ်တက်ပါ။ မကြာခဏ စိတ်ကောက်တက်သည်။ ရမယ်ရှာ၍ ပြောဆိုတက်မည်။",
        "အထွန်း":  "ဂုဏ်သတင်း ကျော်ဇောကာ တိုးတက်မည်။ကူညီ မစသူများ ပေါများမည်။",
        "ရာဇ":     "စိတ် မရှည်တက်။ စကားကို ရှေ့နောက် မညီပဲ ပြောတက်၏။ စိတ် အပြောင်းအလဲ မြန်တက်သည်။",
        "အဓိပတိ":  "ဖွားဇာတာ မဆိုးလှပါ။အကြီးအကဲ ခေါင်းဆောင် ဖြစ်တက်သည်။ နေရာတကာ အနစ်နာ ခံရတက်သည်။",
        "မရဏ":     "အခက်အခဲကြားမှ တိုးတက်အောင် ကိုယ့်ဒူးကိုယ်ချွန် ကြိုးစားရလိမ့်မည်။ များသောအားဖြင့် ကြိုးစား ရုန်းကန်ရသူ များလှသည်။",
        "သိုက်":   "ငွေကြေးကံ ကောင်းတက်သည်။ သို့သော် မဖြစ်သေးသော အရာများကို ကြို၍ တွေးပူနေတက်သည်။",
        "ပုတိ":    "ကျန်းမာရေး သတိပြုရမည်။အထူးသဖြင့် မိမိ အဆင်ပြေရန် အခက်အခဲများက ရှေ့မှ ဆီးကြိုနေတက်ပြီး အဆင်ပြေလာပါက ကျန်းမာရေး အတွက် ငွေကြေး ကုန်ရန် လမ်းစများ ဖြစ်လာတက်၏။"
    };

    const ASTRO_RELATIONS = {
        marriage_enemy: ["0-5","5-0","6-2","2-6","1-4","4-1","8-3","3-8"],
        world_enemy:    ["0-1","1-0","2-3","3-2","4-5","5-4","6-8","8-6","4-6","6-4"],
        external_friend:["0-2","2-0","1-5","5-1","3-6","6-3","4-8","8-4"],
        internal_friend:["0-6","6-0","1-3","3-1","2-5","5-2","4-4","8-8"],
        element_friend: ["0-4","4-0","1-6","6-1","2-8","8-2","3-5","5-3"],
        element_enemy:  ["0-3","3-0","1-2","2-1","4-6","6-4","5-8","8-5"]
    };

    const months = ["ဇန်နဝါရီ","ဖေဖော်ဝါရီ","မတ်","ဧပြီ","မေ","ဇွန်","ဇူလိုင်","သြဂုတ်","စက်တင်ဘာ","အောက်တိုဘာ","နိုဝင်ဘာ","ဒီဇင်ဘာ"];
    const dayNames = ["စနေ","တနင်္ဂနွေ","တနင်္လာ","အင်္ဂါ","ဗုဒ္ဓဟူး","ကြာသပတေး","သောကြာ"];

    // ========== All functions (same as original but with protection) ==========
    function getMahabote(year, month, day) {
        var jd = ceMmDateTime.w2j(year, month, day, 12, 0, 0, 1);
        var dt = new ceMmDateTime(jd, 6.5, 1);
        var my = dt.my;
        var wd = dt.w;
        var idx = ((my - wd) % 7 + 7) % 7;
        return mahaboteMMNames[idx];
    }

    function getMMYear(year, month, day) {
        var jd = ceMmDateTime.w2j(year, month, day, 12, 0, 0, 1);
        var dt = new ceMmDateTime(jd, 6.5, 1);
        return dt.my;
    }

    function getWeekday(year, month, day) {
        var jd = ceMmDateTime.w2j(year, month, day, 12, 0, 0, 1);
        var dt = new ceMmDateTime(jd, 6.5, 1);
        return { wd: dt.w, my: dt.my };
    }

    function getNatchat(burmeseYear) {
        let remain = burmeseYear % 3;
        if (remain === 0) return { name: "🧞ဘီလူး နက္ခတ်", desc: "သူ  ကောင်းလျှင် ကိုယ်ကောင်းမည်။ သူ မကောင်းလျှင် ကိုယ်မကောင်းနိုင်ဟူသော ကြည့်မှန်သဖွယ် နေထိုင်ကြပြီး ပေါင်းရသင်းရ လွန်စွာ ခက်သော သူလည်း ဖြစ်ပါတယ်။ ကွယ်ရာမှာ ဝေဖန် အပြစ်ပြော ခံရခြင်းများကို ကြုံရတတ်ပြီး ဒီလို ပြောတာကိုလည်း ဂရုစိုက်လေ့ မရှိပါဘူး။ အပေါင်းအသင်းများကိုလည်း ကိုယ့်အပေါ် တကယ် နားလည်သူကိုသာ ရွေးချယ်ပြီး ပေါင်းလေ့ ရှိတယ်။ လူအများရဲ့ နောက်လိုက်ထက် ဆရာလုပ်တတ်ခြင်း၊ အမိန့်ပေးတတ်ခြင်း၊ သြဇာပေးလို စိတ်များ ရှိတယ်။ ဒါ့ကြောင့် ကိစ္စ တော်တော်များများမှာ သိအောင် ကြိုးစားလေ့ ရှိကြပါတယ်။ သေလျှင် မြေကြီး၊ ရှင်လျှင်ရွှေထီး ဆိုတဲ့ စိတ်ထားမျိုး ရှိတယ်။ တစ်ခါတရံ ဝေခွဲလို့ မရတဲ့ ကိစ္စများ ပေါ်လာရင် နောက်ဆုတ်လေ့ မရှိပဲ ရှေ့သို့သာ တုံးတိုက်တိုက် ကျားကိုက်ကိုက် ပြုမူတတ်ကြတယ်။ ဒီအချက်ဟာ မှားမှန် ချင့်ချိန်မှု အားနည်းတတ်တဲ့ အဓိက အားနည်းချက် တစ်ခု ဖြစ်ပါတယ်။ ထိုအချက်ကိုတော့ အထူး ပြုပြင်ပါ။ မည်သည့် နေရာတွင် မဆို ထင်ပေါ်ကျော်ကြား လိုကြပါတယ်။ ငယ်စဉ် အခါမှာ အခက်အခဲများနှင့် ကြုံတွေ့ရတတ်တယ်။ ချစ်သူ၊ အိမ်ထောင်ဖက်များနှင့် ပတ်သက်ပြီး ခံစားလွယ် ပေါက်ကွဲ လွယ်တတ်တယ်။ သို့သော် နှစ်နှစ်ခါခါ ချစ်တတ်သူများလည်း ဖြစ်တယ်။ စီးပွားရေးနှင့် ပတ်သက်ပြီး စုပေါင်းပြီး လုပ်ခြင်းထက် တစ်ဦးထဲ လုပ်ကိုင်ရင် ပိုမို ကောင်းမွန်ပြီး အများ အကျိုးနှင့် သက်ဆိုင်တဲ့ လုပ်ငန်းများမှာ အကျိုး လွန်စွာ ပေးသူများ ဖြစ်ပါတယ်။ လိုက်နာဆောက်ရွက် ရမည့် အချက်များမှာ -- ထင်ပေါ်ကျော်ကြားလိုတဲ့ လောဘ ရှိသဖြင့် ထိုလောဘကို ထိန်းချုပ် ရမည်။ မဝေခွဲနိုင်သော ကိစ္စများတွင်တောင် တုံးတိုက်တိုက် ကျားကိုက်ကိုက် စွန်စားတတ်သူ ဖြစ်သဖြင့် အမှားတွေ ဖြစ်တတ်ပြီး ဘဝမှာ အတက်အကျ မြန်တတ်သည်။ ထိုကြောင့် ရှည်ကြာသော အောက်မြင်မှု မြဲမြံသော ရပ်တည်မှုများကို အလိုရှိပါက သေချာ စဉ်းစား ဆင်ခြင်ခြင်း၊ ရှေ့တစ်လှမ်း အတွက် နောက် တစ်လှမ်း ဆုတ်၍ အားယူခြင်းများကို ချိန်ဆ၍ လုပ်ဆောင်ရမည်။ မခံချင်စိတ် များပြားသဖြင့် မခံချင်စိတ်ကြောင့် တစ်ခါတလေ လောကကြီးကိုပင် အရွဲ့တိုက်တတ်ကြသည်။ ထိုမခံချင်စိတ်အား စနစ်တကျ ထိန်းချုပ်ခြင်း၊ မှန်ကန်သော နေရာတွင် အသုံးချတတ်ခြင်းသည်ပင် သင့်အတွက် ထိပ်ဆုံးသို့ ရောက်ရှိမည့် လမ်းပင် ဖြစ်ပါတယ်။ သင်ဟာ ဘီလူးနက္ခတ် အချင်းချင်း ပေါင်းသင်းပါက နာမည် ဂုဏ်သတင်း ‌ကျော်ကြားပြီး ဘုန်းတန်ခိုး ထွန်းတောက်တက်တယ်။ မရပ်မနား လှုပ်ရှား သွားလာ လုပ်ကိုင်ရတက်တယ်။ ကိုယ့်ဒူးကိုယ်ချွန် အိမ်ထောင်ရေးမျိုး ဖြစ်မယ်။ နာမည် ဂုဏ်သတင်း ထွန်းတောက်တဲ့ သားသမီးမျိုး ရတက်တယ်။ ရုတ်တရက် ထီပေါက်သကဲ့သို့ အမွေ ရမှု၊ စီးပွားရေး အောင်မြင်မှု တို့နှင့်တိုက်ဆိုင် ကြုံတွေ့ရတက်တယ်။ မွေးချင်း ပေါက်ဖော်များနှင့်ဝေးကွာ နေထိုင်ရတတ်တယ်။ သားသမီး နည်းပါးလိမ့်မယ်။ နတ် နက္ခတ်နှင့် ပေါင်းသင်းပါကအိမ်ထောင်ရေး ဆူပူမှု များရင် စီးပွားတက်တာ လွယ်တက်တယ်။ ပတ်၀န်းကျင်က မနာလို ၀န်တိုသူတို့ ကြောင့် အခွင့်အရေးကောင်းများ ဆုံးပါးတတ်တယ်။ အခြား ဒေသတွေမှာ  ပြောင်းရွှေ့ နေထိုင် လုပ်ကိုင် ရတက်တယ်။ သားသမီးကောင်း ထွန်းကားတက်ပေမယ့် အကျိုး ခံစားခွင့် နည်းပါတတ်တယ်။ တစ်ပြည်တစ်ရွာမှာ ကြီးပွား ချမ်းသာဖို့ လွယ်လိမ့်မယ်။ ချစ်လွယ် မုန်းလွယ်တဲ့ အိမ်ထောင်ရေးမျိုး ဖြစ်တယ်။ အသက် ကြီးပိုင်း ကာလမှာ အိုဇာတာ ကောင်းတက်ပါတယ်။", type: "demon" };
        else if (remain === 1) return { name: "🧚နတ် နက္ခတ်", desc: "အမှန်တကယ် ချစ်တတ်ပြီး အချစ်ကြီးသူတွေ ဖြစ်တယ်။ မရည်ရွယ်သူများနှင့် မမျှော်လင့်ပဲ ဖူးစာ ဆုံတက်တယ်။ အပေါင်းအသင်း မင်သူ ဖြစ်တာကြောင့် အပေါင်းအသင်းက ကောင်းရင် ကောင်းသလို ကောင်းတဲ့ဘက်ကို ရောက်သွားတတ်ပြီး မကောင်းရင် မကောင်းသလို မကောင်းမှုဘက်ကို အားသာသွားတတ်တယ်။ စိတ်အရောင်ဆိုးဖို့ လွယ်တယ်။ မိမိရဲ့ ရပ်တည်ချက်ကနေ တခြားကို နားယောင်လွယ်တယ်။ အမျိုးသမီး ဆိုရင် ပိုပြီး နားယောင် လွယ်တယ်။ စိတ်ဓာတ် မာပေမယ့် နားယောင်လွယ်ခြင်းဟာ ယုံကြည်လွယ်တဲ့ အားနည်းချက်ကို ဖြစ်စေပါတယ်။ အိမ်ထောင်ရေးမှာတော့ မတည့်တဲ့ နက္ခတ် မရှိပါဘူး။ လိုက်နာရမယ့် အချက် များကတော့--လူ့အောက်ကျို့ပြီး ပေါင်းလေ နက်နဲတဲ့ ပညာရပ်များ၊ အများစုက မရနိုင်တဲ့ နာမည်ကောင်းတွေကို ရရှိတတ်တာကြောင့် အောက်ကျို့ပြီး ပေါင်းပါ။ ဖားခိုင်းတာ မဟုက်ပဲ ဘဝင်မြင့်ပြီး ငါသိ ငါတက် လုပ်တာမျိုးကို ရှောင်ပြီး လိုက်လျောညီထွေ နေရမယ်လို့ ဆိုလိုတာပါ။ နားယောင်လွယ် ယုံကြည်လွယ်သူ ဖြစ်လို့ သူတစ်ပါးကို ယုံကြည်တာ မလွယ်လေ တိုးတက်လေ ဖြစ်လို့ ယုံကြည်တာကိုမလွယ်ပါစေနှင့်။ ချင့်ချိန် စဉ်းစားပါ။ အပေါင်းအသင်း များရင် များသည့် အလျောက် အကုန်လုံးကို ပေါင်းသင်းခြင်း မပြုဘဲ ရှောင်သင့်သူကို ရှောင်၊ ပေါင်းသင့်သူကို ပေါင်းပြီး မရှောင်နိုင်ရင်လည်း ကိုယ်ပေါင်း စိတ်ခွာ အတိုင်း နေထိုင်ရမယ်။ စိတ်ရှည်သည်းခံပါ။ စိတ်ရှည်သည်းခံခြင်းဟာ သင့် အတွက် ထိပ်ဆုံးကို ရောက်ရှိမယ့် လမ်းပဲ ဖြစ်ပါတယ်။ လူနက္ခတ် ပိုင်ရှင်များနဲ့ ဖူးစာ ဆုံရင်တော့ ကြီးပွား ချမ်းသာဖို့ အခွင့်အရေးတွေ ရရှိလိမ့်မယ်။ ဉာဏ်ရည် ထက်မြက်ပြီး အကျင့်သီလနှင့် ပြည့်စုံတဲ့ သားသမီးတို့ကို ရရှိတက်တယ်။ ရာထူး၊ ဂုဏ်ထူးတို့ တက်လွယ်လိမ့်မယ်။ မိမွေ ဖမွေ တို့ကိုလည်း ခံစားရလိမ့်မယ်။ တစ်ဦးနှင့် တစ်ဦး ခေတ္တ ယာယီ ခွဲခွှာရတဲ့ အချိန်တွေ များလိမ့်မယ်။ အိမ်ထောင်ရေး ကိစ္စများမှာ နားလည်မှု အနည်းငယ် လွဲမှားတတ်ပေမယ့် နားလည်မှု ပြန်လည်ထားရှိနိုင်ပါလိမ့်မယ်။ အိမ်ထောင်ဘက်ဟာ နတ်နက္ခတ် ဖြစ်ပြီး နတ်နက္ခတ် အချင်းချင်း ပေါင်းသင်းပါက တစ်ဦးအပေါ် တစ်ဦး သဘောထား ကြီးပြီး ကြင်ကြင်နာနာနဲ့ မြတ်နိုး ချစ်ခင်နိုင်လိမ့်မယ်။ ရောင့်ရဲလွယ်တဲ့ မိသားစု ဘ၀ကို ရရှိပြီး အေးချမ်း သာယာပြီး စီးပွားရေးက အတိုင်းအဆ မရှိ တိုးတက်မြင့်မားတတ်တယ်။ ထင်ရှား ကျော်ကြားသူများက ကြည့်ရှု စောင့်ရှောက်ပေးမှုကို ရတက်တယ်။ အဆင်း လှပတဲ့ သားသမီး ရတနာများ ထွန်းကားနိုင်တယ်။ အလှူကြီးတွေ ပေးရတတ်ပြီး အိမ်ထောင်ရေး သာယာကာ တစ်ဦးအပေါ် တစ်ဦးသစ္စာရှိစွာ ပေါင်းသင်းဆက်ဆံနိုင်ပါလိမ့်မယ်။ ဘီလူး နက္ခတ် ပိုင်ရှင်နဲ့ ပေါင်းသင်းပါကအိမ်ထောင်ရေး ဆူပူမှု များရင် စီးပွားတက်တာ လွယ်တက်တယ်။ ပတ်၀န်းကျင်က မနာလို ၀န်တိုသူတို့ ကြောင့် အခွင့်အရေးကောင်းများ ဆုံးပါးတတ်တယ်။ အခြား ဒေသတွေမှာ  ပြောင်းရွှေ့ နေထိုင် လုပ်ကိုင် ရတက်တယ်။ သားသမီးကောင်း ထွန်းကားတက်ပေမယ့် အကျိုး ခံစားခွင့် နည်းပါတတ်တယ်။ တစ်ပြည်တစ်ရွာမှာ ကြီးပွား ချမ်းသာဖို့ လွယ်လိမ့်မယ်။ ချစ်လွယ် မုန်းလွယ်တဲ့ အိမ်ထောင်ရေးမျိုး ဖြစ်တယ်။ အသက် ကြီးပိုင်း ကာလမှာ အိုဇာတာ ကောင်းတက်ပါတယ်။", type: "angel" };
        else return { name: "🧒လူ နက္ခတ်", desc: "ဘ၀မှာ ပြောင်းလဲမှုတွေ မကြာခဏ ဖြစ်တက်ပြီး မွေးရပ်မြေကနေ ပြောင်းရွှေ့နေထိုင်ရတက်ကာ ရုတ်တရက် အိမ်ထောင်ကျခြင်း၊ မိဘများနှင့် ခွဲခွာရခြင်း ညီအစ်ကို မောင်နှမ ဆွေမျိုးများနှင့် ခွဲခွာရခြင်း စတာတွေကို ကြုံတွေ့ရလိမ့်မယ်။ မိမိ အပေါ်ကို တင်စီးတဲ့ စကား မာန ထောင်လွှားစွာ ပြောဆိုတဲ့ စကား‌တွေကို မခံချင်သူတွေ ဖြစ်ပြီး အများစုက ချက်ချင်းလိုလို တုံ့ပြန်တတ်ကြတယ်။ အိုးရွဲ့ကို စလောင်းရွဲ့နဲ့ ဖုံးလိုတဲ့ စိတ် ရှိတယ်။ သူဆိုးလို့ ကိုယ် လိုက်ဆိုးရင် ကိုယ်ပါ အပြစ်ရှိသူ ဖြစ်သွားတတ်တာကြောင့် ဒီအချက်ဟာ သင့်ရဲ့ အဓိက အားနည်းချက် ဖြစ်တယ်။ ဥာဏ်ရည်ဥာဏ်သွေး ကောင်းတဲ့ သူ ဖြစ်တယ်။ သင့်ရဲ့ ထူးခြားချက်ကတော့ အကျဉ်းအကြပ်ထဲ ရောက်နေရင်တောင် အခွင့်အလမ်းကို ရအောင် ရှာဖွေတတ်တယ်။ အကြောင်းအရာ တစ်ခုခုကို အမြဲ စဉ်းစားနေတတ်တယ်။ စိတ်ကို အနား မပေးတက်ဘူး။ မိမွေ ဖမွေထက် ကိုယ့်ဒူးကိုယ်ချွန်လိုသူ ဖြစ်ပြီး ဘဝပေး ကုသိုလ်ကံ အရလည်း ဒီလို ပုံစံမျိုးသာ ဖြစ်လာတတ်တယ်။ များသောအားဖြင့် ညီအစ်ကို၊ မောင်နှမများနှင့် မတည့်တတ်ဘူး။ မိသားစုနဲ့ အဆင်မပြေတတ်ပါဘူး။ ချစ်သူရည်းစား များပြားတတ်ခြင်း ဒါမှမဟုတ် အချစ်ရေး အိမ်ထောင်ဘက် အပြိုင်အဆိုင်များကို ကြုံတွေ့တတ်ကြတယ်။ နောက်ဆုံး ပြိုင်စရာမရှိရင် ချစ်သူ အချင်းချင်း လင်မယား အချင်းချင်း အပြိုင် စိတ်ဆိုးတာ အပြိုင် စိတ်ကောက်တတ်ကြပါတယ်။ ဘ၀ လုပ်ငန်းတွေမှာ ပညာရေးနဲ့ ပက်သက်တဲ့ လုပ်ငန်းများထက် စီးပွားရေး လုပ်ငန်းတွေမှာ  ပိုမိုပြီး အကျိုးပေးပါလိမ့်မယ်။ သင့်ရဲ့ အိမ်ထောင်ဘက် အနေနဲ့ လူ နက္ခတ်၊ နတ် နက္ခတ် ပိုင်ရှင်တွေနဲ့ သင့်တော်ပါတယ်။ ဘီလူး နက္ခတ် ပိုင်ရှင်များနဲ့ မသင့်တော်ပါဘူး။ လိုက်နာ ဆောင်ရွက်သင့်တဲ့ အချက်တွေကတော့--သင်ဟာ စကားပြော မာကျောတက်ရင် သိမ်မွေ့စွာ ပြောဆိုပါ။ ဒါဆိုရင် စကားပြောပညာနှင့် နဂိုရှိပြီးသား ဘ၀ အသိပညာတို့ဟာ ပေါင်းစပ်မိပြီး လူအများက အားကိုးအားထားသူများ ဖြစ်လာကာ စီးပွားရေး အောင်မြင်ရေး အတွက်လည်း အထောက်အပံ့များ ဖြစ်လာပါလိမ့်မယ်။ ဒါကြောင့် စကားမာမာ ပြောခြင်းကို အထူး ရှောင်ကြဉ်ပါ။ အတိုက်အခံ သဘောမျိုးတွေကို ရှောင်ပါ။ ပြန်လည် တုံ့ပြန်ခြင်းထက် ဥပက္ခာ ပြုလိုက်ခြင်းဖြင့် မထင်မှတ်ထားတဲ့ ကျော်ကြားမှု ကောင်းသတင်းများကို ပိုင်ဆိုင်ပါလိမ့်မယ်။ စိတ်ကို ငြိမ်အောင် ထိန်းချုပ်ပါ။ ရုတ်တရက် တုံ့ပြန်ပြီး မပြောခင် စိတ်ကို ငြိမ်အောင် ထိန်းချုပ်ပြီးမှ ပြောဆိုရင် ပိုမို ကောင်းမွန်လိမ့်မယ်။ ကိုယ်ကာယအား စိတ်နှလုံးအား ကောင်းမွန်သူ ဖြစ်တာကြောင့် စကား အပြောအဆိုကို  ဆင်ခြင်ပြီး ပြောဆိုခြင်းဟာ လူနက္ခတ်ပိုင်ရှင် ဖြစ်တဲ့ သင့် အတွက် ထိပ်ဆုံးကို ရောက်ရှိမယ့် လမ်းစပဲ ဖြစ်ပါတယ်။ အိမ်ထောင်ရေးမှာတော့ သင်ဟာ လူနက္ခတ် အချင်းချင်း ပေါင်းသင်းပါက တစ်ဦးအပေါ်  တစ်ဦး နားလည်မှု အပြည့်နဲ့ လက်တွဲရတက်ပြီး ယဉ်ကျေးသိမ်မွေ့တဲ့ သားသမီး ရတနာများ ထွန်းကားတက်တယ်။ လူချစ်လူခင် ပေါများလိမ့်မယ်။ လူကြီးမိဘများက ကူညီ မစ တက်တယ်။ အထူးသဖြင့် သာယာတဲ့ အိမ်ထောင်ရေးမျိုး ဖြစ်တက်ပါတယ်။ နတ် နက္ခတ် ပေါင်းသင်းပါက ကြီးပွား ချမ်းသာဖို့ အခွင့်အရေးတွေ ရရှိလိမ့်မယ်။ ဉာဏ်ရည် ထက်မြက်ပြီး အကျင့်သီလနှင့် ပြည့်စုံတဲ့ သားသမီးတို့ကို ရရှိတက်တယ်။ ရာထူး၊ ဂုဏ်ထူးတို့ တက်လွယ်လိမ့်မယ်။ မိမွေ ဖမွေ တို့ကိုလည်း ခံစားရလိမ့်မယ်။ တစ်ဦးနှင့် တစ်ဦး ခေတ္တ ယာယီ ခွဲခွှာရတဲ့ အချိန်တွေ များလိမ့်မယ်။ အိမ်ထောင်ရေး ကိစ္စများမှာ နားလည်မှု အနည်းငယ် လွဲမှားတတ်ပေမယ့် နားလည်မှု ပြန်လည် ထားရှိနိုင်ပါလိမ့်မယ်။ ဘီလူးနက္ခတ်တို့ ပေါင်းသင်းပါက သဘောထား ကွဲလွဲမှု များပြီး တစ်ဦးအပေါ် တစ်ဦးက မာန ထောင်လွှားပြီး အတင်မခံတာကြောင့် စိတ်မချမ်းသာမှု များလိမ့်မယ်။ တစ်ဦး မဟုက် တစ်ဦး နာတာရှည် ကျန်းမာရေး ညံ့ဖျင်းတတ်တယ်။ အိမ်ထောင်ရေး၊ စီးပွားရေး၊ လူမှုရေးတို့မှာ ဘေးပယောဂ အနှောင့်အယှက်များ သွေးခွဲခြင်းများ ကြုံရတက်တယ်။ ရုန့်ရင်း ကြမ်းတမ််းတဲ့ မလိမ္မာတဲ့ သားသမီးမျိုး ရတက်တယ်။ တော်လှန် ပုန်ကန်မယ့် တပည့် လက်သားများနဲ့ ကြုံရတက်တယ်။  စီးပွားရေး ရုတ်တရက် ကျဆင်းတက်ပြီး ရုတ်တရက် ကျန်းမာရေး ဖောက်ပြန်တာမျိုး ကြုံရတက်တယ်။ သားသမီးအကျိုး ခံစားရခွင့် နည်းတယ်။ လူကြီး မိဘများက သဘော မတူတဲ့ အိမ်ထောင်ရေးမျိုး ဖြစ်တတ်ပါတယ်။", type: "human" };
    }

    function getNatchatCompatibility(mType, fType) {
        if ((mType === "human" && fType === "human") || (mType === "angel" && fType === "angel") ||
            (mType === "demon" && fType === "demon") || (mType === "human" && fType === "angel") ||
            (mType === "angel" && fType === "human") || (mType === "demon" && fType === "angel") ||
            (mType === "angel" && fType === "demon")) {
            return { compatible: true, effect: "အချစ်၊ ချမ်းသာ၊ အသက်ရှည်၊ ဂုဏ်သတင်း", scoreAdjust: 0 };
        }
        if ((mType === "human" && fType === "demon") || (mType === "demon" && fType === "human")) {
            return { compatible: false, effect: "အိမ်ထောင်ရေး အခက်အခဲ၊ အဆင်မပြေ၊ ဆင်းရဲ ဒုက္ခ", scoreAdjust: -20 };
        }
        return { compatible: true, effect: "သာမန်", scoreAdjust: 0 };
    }

    function checkElementCompatibility(mNum, fNum) {
        const isMale   = [1,2,3,4].includes(mNum);
        const isFemale = [0,5,6,8].includes(mNum);
        const isMale2  = [1,2,3,4].includes(fNum);
        const isFemale2= [0,5,6,8].includes(fNum);
        const maleMatch = (isMale && isFemale2) || (isMale2 && isFemale);

        const isPapa  = [1,3,0,8].includes(mNum);
        const isSoma  = [2,4,5,6].includes(mNum);
        const isPapa2 = [1,3,0,8].includes(fNum);
        const isSoma2 = [2,4,5,6].includes(fNum);
        const tempMatch = (isPapa && isSoma2) || (isSoma && isPapa2) || (isSoma && isSoma2);

        let elementMatch = false;
        if ((mNum===1&&fNum===3)||(mNum===3&&fNum===1)) elementMatch=true;
        if ((mNum===0&&fNum===8)||(mNum===8&&fNum===0)) elementMatch=true;
        if ((mNum===4&&fNum===5)||(mNum===5&&fNum===4)) elementMatch=true;
        if ((mNum===6&&fNum===2)||(mNum===2&&fNum===6)) elementMatch=true;

        const isCompatible = maleMatch && tempMatch && elementMatch;

        let msg = "";
        if (isCompatible) {
            msg = `<div class="element-msg" style="border-color:#88ff88;"><strong>✨✅✅ ဓာတ် သဘာဝ တည့်ပါသည်</strong><br>• ဓာတ်ဖို + ဓာတ်မ = တည့်သည်<br>• ပါပ + သောမ (သို့) သောမ+သောမ = တည့်သည်<br>• ဓာတ်လေးပါး အရ တည့်ပါသည်။</div>`;
        } else {
            msg = `<div class="element-msg" style="border-color:#ff8888;"><strong>❌ ဓာတ် သဘာဝ မတည့်ပါ</strong><br>• ဓာတ်ဖို+ဖို (သို့) ဓာတ်မ+မ = မတည့်ပါ<br>• ပါပ+ပါပ = မတည့်ပါ<br>• ဓာတ်လေးပါး အရ မတည့်ပါ။</div>`;
        }
        return { compatible: isCompatible, msg: msg, scoreAdjust: isCompatible ? 0 : -15 };
    }

    function getAstroProperties(num) {
        const isMaleElement = [1,2,3,4].includes(num);
        const isPapa = [1,3,0,8].includes(num);
        const elements = {
            1: "အန္တော (မီးခဲ ဓာတ်)", 0: "အန္တော (မီးတောက် မီးလျှံ ဓာတ်)",
            2: "ဂဗ္ဗေ (ကျောက်သား မြေဓာတ်)", 5: "ဂဗ္ဗေ (မြေသား ဓာတ်)",
            3: "စရေ (လေပြေလေညင်း ဓာတ်)", 8: "စရေ (လေမုန်တိုင်း ဓာတ်)",
            4: "ဝံသေ (ရေချို ဓာတ်)", 6: "ဝံသေ (ရေငန် ဓာတ်)"
        };
        return {
            gender: isMaleElement ? "ဓာတ်ဖို" : "ဓာတ်မ",
            temp: isPapa ? "ပါပ (အပူဂြိုဟ်)" : "သောမ (အအေးဂြိုဟ်)",
            nature: elements[num] || ""
        };
    }

    function checkUdathane(m, f) {
        if ((m===1&&f===1)||(m===3&&f===3)||(m===0&&f===0)||(m===0&&f===3)||(m===3&&f===0)) {
            return "ပါပမည ဥဒါသိန် (မတင်မကျ ဖြစ်ခြင်း)";
        }
        if ((m===2&&f===2)||(m===4&&f===4)||(m===5&&f===5)||(m===6&&f===6)||
            (m===4&&f===5)||(m===5&&f===4)||(m===5&&f===6)||(m===6&&f===5)) {
            return "သောမ အညမည ဥဒါသိန် (တည်ငြိမ် အေးချမ်းခြင်း)";
        }
        if ((m===1&&f===2)||(m===2&&f===1)||(m===2&&f===0)||(m===0&&f===2)||(m===3&&f===4)||(m===4&&f===3)) {
            return "ပဋိပက္ခ ဥဒါသိန် (စိတ် ပင်ပန်းခြင်း၊ အဖျား ရှူးတက်ခြင်း)";
        }
        return null;
    }

    function saveLog(m, f, s, d) {
        let logs = JSON.parse(localStorage.getItem('astro_v7_logs') || "[]");
        logs.unshift({ id: Date.now().toString(), name: `${m} & ${f}`, score: s, detail: d });
        if(logs.length > 20) logs.pop();
        localStorage.setItem('astro_v7_logs', JSON.stringify(logs));
        if(typeof displayLogs === 'function') displayLogs();
    }

    function displayLogs() {
        let logs = JSON.parse(localStorage.getItem('astro_v7_logs') || "[]");
        const logList = document.getElementById('logList');
        if(!logList) return;
        logList.innerHTML = logs.map(l => `
            <div class="history-item">
                <div style="cursor:pointer; flex-grow:1;" onclick="showSavedModal('${l.id}')">
                    <b>${escapeHtml(l.name)}</b> <span style="color:var(--neon); margin-left:10px;">${l.score}</span>
                </div>
                <span class="del-btn" onclick="delLog('${l.id}')">&times;</span>
            </div>
        `).join('') || "<p style='color:#555; text-align:center;'>မှတ်တမ်း မရှိသေးပါ။</p>";
    }

    function showSavedModal(id) {
        let logs = JSON.parse(localStorage.getItem('astro_v7_logs') || "[]");
        let item = logs.find(x => x.id === id);
        if(item && typeof showModal === 'function') showModal(item.name, item.score, item.detail);
    }

    function delLog(id) {
        let logs = JSON.parse(localStorage.getItem('astro_v7_logs') || "[]").filter(x => x.id !== id);
        localStorage.setItem('astro_v7_logs', JSON.stringify(logs));
        displayLogs();
    }

    function clearLogs() {
        if(confirm("မှတ်တမ်း အားလုံး ဖျက်မလား?")) {
            localStorage.removeItem('astro_v7_logs');
            displayLogs();
        }
    }

    function escapeHtml(str) {
        return str.replace(/[&<>]/g, function(m) {
            if(m === '&') return '&amp;';
            if(m === '<') return '&lt;';
            if(m === '>') return '&gt;';
            return m;
        });
    }

    // Main Analysis Function
    window.mainAnalyze = function() {
        const mn   = document.getElementById('mName').value.trim() || "အမျိုးသား";
        const fn   = document.getElementById('fName').value.trim() || "အမျိုးသမီး";

        const mDVal = parseInt(document.getElementById('mDay').value);
        const mMVal = parseInt(document.getElementById('mMonth').value) + 1;
        const mYVal = parseInt(document.getElementById('mYear').value);

        const fDVal = parseInt(document.getElementById('fDay').value);
        const fMVal = parseInt(document.getElementById('fMonth').value) + 1;
        const fYVal = parseInt(document.getElementById('fYear').value);

        if(isNaN(mDVal)||isNaN(mMVal)||isNaN(mYVal)||isNaN(fDVal)||isNaN(fMVal)||isNaN(fYVal)) {
            alert("ရက်စွဲကို မှန်ကန်စွာ ဖြည့်သွင်းပါ");
            return;
        }

        const mJD = ceMmDateTime.w2j(mYVal, mMVal, mDVal, 12, 0, 0, 1);
        const mDT = new ceMmDateTime(mJD, 6.5, 1);
        const mMY = mDT.my;
        const mWD = mDT.w;

        const fJD = ceMmDateTime.w2j(fYVal, fMVal, fDVal, 12, 0, 0, 1);
        const fDT = new ceMmDateTime(fJD, 6.5, 1);
        const fMY = fDT.my;
        const fWD = fDT.w;

        const mMahaIdx = ((mMY - mWD) % 7 + 7) % 7;
        const fMahaIdx = ((fMY - fWD) % 7 + 7) % 7;
        const mh = mahaboteMMNames[mMahaIdx];
        const fh = mahaboteMMNames[fMahaIdx];

        let mNum = mWD;
        let fNum = fWD;
        if(mWD === 4 && document.getElementById('mRahu').checked) mNum = 8;
        if(fWD === 4 && document.getElementById('fRahu').checked) fNum = 8;

        const pair    = `${mNum}-${fNum}`;
        const revPair = `${fNum}-${mNum}`;

        const mNatchat = getNatchat(mMY);
        const fNatchat = getNatchat(fMY);
        const natchatCompat = getNatchatCompatibility(mNatchat.type, fNatchat.type);

        let natchatMsg = "";
        if (!natchatCompat.compatible) {
            natchatMsg = `<div class="natchat-msg"><strong>🌟 နက္ခတ် ရလဒ် (လူ/နတ်/ဘီလူး)</strong><br>${mn} နက္ခတ်: <span class="highlight">${mNatchat.name}</span> (${mNatchat.desc})<br>${fn} နက္ခတ်: <span class="highlight">${fNatchat.name}</span> (${fNatchat.desc})<br>ပေါင်းဖက်ရန်: <span style="color:#ff8888;">မသင့်</span><br><span style="color:#ffaa00;">⚠️ ရာခိုင်နှုန်း 20 လျှော့ပါသည်။</span></div>`;
        } else {
            natchatMsg = `<div class="natchat-msg"><strong>🌟 နက္ခတ် ရလဒ် (လူ/နတ်/ဘီလူး)</strong><br>${mn} နက္ခတ်: <span class="highlight">${mNatchat.name}</span> (${mNatchat.desc})<br>${fn} နက္ခတ်: <span class="highlight">${fNatchat.name}</span> (${fNatchat.desc})<br>ပေါင်းဖက်ရန်: <span style="color:#88ff88;">သင့်</span></div>`;
        }

        const elementCompat = checkElementCompatibility(mNum, fNum);

        let yantraMsg = "";
        if ((mNum===0&&fNum===5)||(mNum===5&&fNum===0)) {
            yantraMsg = `<div style="background:rgba(0,242,255,0.1); border:1px solid var(--neon); padding:12px; border-radius:8px; margin-top:15px;"><strong>🪷 အိမ်ထောင်ရန် အတွက် (ယတြာ)</strong><br>သစ်အယ်သားကို ဘုရား ထုပါ။ ရေ ကသစ်သားကို ပလ္လင် ထုပါ။<br>ပလ္လင် ပေါ်တွင် ဘုရား ရုပ်ပွားတော်ကို တင်၍ ကိုးကွယ်ရမည်။</div>`;
        } else if ((mNum===6&&fNum===2)||(mNum===2&&fNum===6)) {
            yantraMsg = `<div style="background:rgba(0,242,255,0.1); border:1px solid var(--neon); padding:12px; border-radius:8px; margin-top:15px;"><strong>🪷 အိမ်ထောင်ရန် အတွက် (ယတြာ)</strong><br>ဗာဒံသားကို ဘုရားထုပြီး ဩဇာသားကို ပလ္လင် ထုပါ။</div>`;
        } else if ((mNum===1&&fNum===4)||(mNum===4&&fNum===1)) {
            yantraMsg = `<div style="background:rgba(0,242,255,0.1); border:1px solid var(--neon); padding:12px; border-radius:8px; margin-top:15px;"><strong>🪷 အိမ်ထောင်ရန် အတွက် (ယတြာ)</strong><br>ထောက်ကြံ့သားကို ဘုရားထုပါ။ စိန်ပန်းသားကို ပလ္လင် ထုပါ။</div>`;
        } else if ((mNum===8&&fNum===3)||(mNum===3&&fNum===8)) {
            yantraMsg = `<div style="background:rgba(0,242,255,0.1); border:1px solid var(--neon); padding:12px; border-radius:8px; margin-top:15px;"><strong>🪷 အိမ်ထောင်ရန် အတွက် (ယတြာ)</strong><br>စိန်ပန်းသားကို ဘုရားထုပြီး ခရေသားကို ပလ္လင် ထုပါ။</div>`;
        } else if ((mNum===3&&fNum===4)||(mNum===4&&fNum===3)) {
            yantraMsg = `<div style="background:rgba(0,242,255,0.1); border:1px solid var(--neon); padding:12px; border-radius:8px; margin-top:15px;"><strong>🪷 အိမ်ထောင်ရန် အတွက် (ယတြာ)</strong><br>ခရေသားကို ဘုရားထုပါ။ စိန်ပန်းသားကို ပလ္လင် ထုပါ။</div>`;
        }

        const isMarriageEnemy = ASTRO_RELATIONS.marriage_enemy.includes(pair) || ASTRO_RELATIONS.marriage_enemy.includes(revPair);
        const isWorldEnemy    = ASTRO_RELATIONS.world_enemy.includes(pair)    || ASTRO_RELATIONS.world_enemy.includes(revPair);
        const isExtFriend     = ASTRO_RELATIONS.external_friend.includes(pair)|| ASTRO_RELATIONS.external_friend.includes(revPair);
        const isIntFriend     = ASTRO_RELATIONS.internal_friend.includes(pair)|| ASTRO_RELATIONS.internal_friend.includes(revPair);
        const isElemFriend    = ASTRO_RELATIONS.element_friend.includes(pair) || ASTRO_RELATIONS.element_friend.includes(revPair);
        const isElemEnemy     = ASTRO_RELATIONS.element_enemy.includes(pair)  || ASTRO_RELATIONS.element_enemy.includes(revPair);
        const uda = checkUdathane(mNum, fNum);

        let relation = "ပုံမှန်";
        let score    = 70;
        let warningMsg = "";

        if (isMarriageEnemy)     { relation="အိမ်ထောင် ရန်"; score=35; warningMsg+=`<div class="pakka-msg">🚫 အိမ်ထောင် ရန် ကျရောက်နေပါသည်</div>`; }
        else if (isWorldEnemy)   { relation="ကမ္ဘာ့ ရန်";   score=30; warningMsg+=`<div class="pakka-msg">🚫 ကမ္ဘာ့ ရန် ကျရောက်နေပါသည်</div>`; }
        else if (isExtFriend)    { relation="အပြင် မိတ်";   score=85; }
        else if (isIntFriend)    { relation="အတွင်း မိတ်";  score=90; }
        else if (isElemFriend)   { relation="ဓာတ် မိတ်";    score=80; }
        else if (isElemEnemy)    { relation="ဓာတ် ရန်";     score=50; warningMsg+=`<div class="pakka-msg">🚫 ဓာတ် ရန် ကျရောက်နေပါသည်</div>`; }
        else if (uda)            { relation=uda;            score=65; }

        score += natchatCompat.scoreAdjust;
        if (!elementCompat.compatible) score += elementCompat.scoreAdjust;

        const isPakka = (
            (mMahaIdx===4 && fMahaIdx===3) || (mMahaIdx===3 && fMahaIdx===4) ||
            (mMahaIdx===5 && fMahaIdx===2) || (mMahaIdx===2 && fMahaIdx===5) ||
            (mMahaIdx===6 && fMahaIdx===1) || (mMahaIdx===1 && fMahaIdx===6) ||
            (mMahaIdx===0 && fMahaIdx===0)
        );

        if (isPakka) {
            warningMsg += `<div class="pakka-msg">⚠️ သင်တို့၏ ဇာတာမှာ ပက္ခမိ၍ ညံပါသည်</div>`;
            score -= 25;
        }

        const busDayValues = [1,2,3,4,5,6,7];
        const mBusVal = busDayValues[mWD] || 1;
        const fBusVal = busDayValues[fWD] || 1;
        const busRem  = (mBusVal + fBusVal) * 3 % 7;
        const goodBusiness = [0,2,4,5,6].includes(busRem);
        const fortuneMap = {
            0:"ဥစ္စာ စီးပွား ဖြစ်ထွန်းမည်။",
            1:"ဥစ္စာမရှိ၊ ဆင်းရဲတတ်၏။",
            2:"ကြွယ်ဝ ချမ်းသာမည်။",
            3:"ဆင်းရဲတတ်၏။",
            4:"ထင်ရှား ကျော်ဇောမည်။",
            5:"ချမ်းသာ ကြွယ်ဝမည်။",
            6:"သူဌေး ဖြစ်မည်။"
        };
        const businessFortune = fortuneMap[busRem];

        if (score >= 85 && natchatCompat.compatible && !isPakka && goodBusiness && elementCompat.compatible) {
            score = 100;
        }

        if (score < 25)  score = 25;
        if (score > 100) score = 100;

        const mProp = getAstroProperties(mNum);
        const fProp = getAstroProperties(fNum);

        const mDayLabel = mNum === 8 ? "ရာဟု (ဗုဒ္ဓဟူး)" : dayNames[mWD];
        const fDayLabel = fNum === 8 ? "ရာဟု (ဗုဒ္ဓဟူး)" : dayNames[fWD];

        const resHTML = `
            ${warningMsg}
            ${natchatMsg}
            ${elementCompat.msg}
            ${yantraMsg}
            <div style="text-align:center; background:#222; padding:10px; border-radius:8px; margin-bottom:15px;">
                <div>${mn}: <span class="highlight">${mDVal}-${mMVal}-${mYVal} (${mDayLabel})</span> | မြန်မာနှစ် <span class="highlight">${mMY}</span></div>
                <div>${fn}: <span class="highlight">${fDVal}-${fMVal}-${fYVal} (${fDayLabel})</span> | မြန်မာနှစ် <span class="highlight">${fMY}</span></div>
            </div>
            <div>
                <span class="res-label">💑 အိမ်ထောင်ရေးနှင့် မိတ်ဖက်</span>
                ဆက်နွယ်မှု: <span class="highlight">${relation}</span>

                <span class="res-label">💰 စီးပွားရေး ကံ</span>
                ${businessFortune}

                <span class="res-label">🔮 မဟာဘုတ်</span>
                ${mn}: <span class="highlight">${mh}ဖွား</span> (${bhummi[mh] || ""})<br>
                ${fn}: <span class="highlight">${fh}ဖွား</span> (${bhummi[fh] || ""})

                <span class="res-label">🔥 ဓာတ် သဘာဝ</span>
                ${mn}: ${mProp.gender} | ${mProp.temp}<br><small>${mProp.nature}</small><br>
                ${fn}: ${fProp.gender} | ${fProp.temp}<br><small>${fProp.nature}</small>
            </div>
        `;

        if(typeof showModal === 'function') showModal(`${mn} & ${fn}`, score + "%", resHTML);
        saveLog(mn, fn, score + "%", resHTML);
    };

    function initDateSelectors() {
        let dOpts = "";
        for(let i=1; i<=31; i++) dOpts += `<option value="${i}">${i}</option>`;
        let mOpts = "";
        months.forEach((v,i) => mOpts += `<option value="${i}">${v}</option>`);

        const mDay = document.getElementById('mDay');
        const fDay = document.getElementById('fDay');
        const mMonth = document.getElementById('mMonth');
        const fMonth = document.getElementById('fMonth');
        
        if(mDay) mDay.innerHTML = dOpts;
        if(fDay) fDay.innerHTML = dOpts;
        if(mMonth) mMonth.innerHTML = mOpts;
        if(fMonth) fMonth.innerHTML = mOpts;
        
        const mYear = document.getElementById('mYear');
        const fYear = document.getElementById('fYear');
        if(mYear) mYear.value = 1992;
        if(fYear) fYear.value = 1992;
    }

    window.openMPicker = function() { 
        const picker = document.getElementById('mPicker');
        if(picker) picker.showPicker();
    };
    window.openFPicker = function() { 
        const picker = document.getElementById('fPicker');
        if(picker) picker.showPicker();
    };
    window.syncMPicker = function() {
        const val = document.getElementById('mPicker').value;
        if(!val) return;
        const date = new Date(val + "T12:00:00");
        const mDay = document.getElementById('mDay');
        const mMonth = document.getElementById('mMonth');
        const mYear = document.getElementById('mYear');
        if(mDay) mDay.value = date.getDate();
        if(mMonth) mMonth.value = date.getMonth();
        if(mYear) mYear.value = date.getFullYear();
    };
    window.syncFPicker = function() {
        const val = document.getElementById('fPicker').value;
        if(!val) return;
        const date = new Date(val + "T12:00:00");
        const fDay = document.getElementById('fDay');
        const fMonth = document.getElementById('fMonth');
        const fYear = document.getElementById('fYear');
        if(fDay) fDay.value = date.getDate();
        if(fMonth) fMonth.value = date.getMonth();
        if(fYear) fYear.value = date.getFullYear();
    };
    window.displayLogs = displayLogs;
    window.clearLogs = clearLogs;
    window.delLog = delLog;
    window.showSavedModal = showSavedModal;
    window.initDateSelectors = initDateSelectors;
    
    // Auto initialize when DOM ready
    if(document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initDateSelectors();
            displayLogs();
        });
    } else {
        initDateSelectors();
        displayLogs();
    }
})();