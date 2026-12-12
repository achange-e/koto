window.KOTO_DATA = window.KOTO_DATA || {};
window.KOTO_DATA.grammarCourse = {
  "stages": [
    {
      "id": "stage1",
      "code": "STAGE I",
      "title": "第一阶段 · 零基础 → 直通 N2（24 课）",
      "subtitle": "从 N5 到 N2 系统语法全覆盖，每课先学生词再讲白话公式",
      "accent": "matsu",
      "targetExam": "JLPT N2"
    },
    {
      "id": "stage2",
      "code": "STAGE II",
      "title": "第二阶段 · N2 → 冲刺 N1（12 课）",
      "subtitle": "文语残留、高阶情感评价与社论长难句精读突破",
      "accent": "indigo",
      "targetExam": "JLPT N1"
    }
  ],
  "lessons": [
    {
      "id": "g-01",
      "number": "01",
      "stage": "stage1",
      "level": "N5",
      "glyph": "は",
      "title": "名词判断句",
      "subtitle": "用「は」提出主题，用「です」判断身份或类别。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "私",
          "kana": "わたし",
          "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>",
          "meaning": "我",
          "morae": [
            "わ",
            "た",
            "し"
          ],
          "pitch": 0,
          "bridge": "我联想"
        },
        {
          "kanji": "学生",
          "kana": "がくせい",
          "rubyHtml": "<ruby>学生<rt>がくせい</rt></ruby>",
          "meaning": "学生",
          "morae": [
            "が",
            "く",
            "せ",
            "い"
          ],
          "pitch": 0,
          "bridge": "学生联想"
        },
        {
          "kanji": "先生",
          "kana": "せんせい",
          "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>",
          "meaning": "老师",
          "morae": [
            "せ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 3,
          "bridge": "老师联想"
        },
        {
          "kanji": "友達",
          "kana": "ともだち",
          "rubyHtml": "<ruby>友達<rt>ともだち</rt></ruby>",
          "meaning": "朋友",
          "morae": [
            "と",
            "も",
            "だ",
            "ち"
          ],
          "pitch": 0,
          "bridge": "朋友联想"
        },
        {
          "kanji": "会社",
          "kana": "かいしゃ",
          "rubyHtml": "<ruby>会社<rt>かいしゃ</rt></ruby>",
          "meaning": "公司",
          "morae": [
            "か",
            "い",
            "し",
            "ゃ"
          ],
          "pitch": 2,
          "bridge": "公司联想"
        },
        {
          "kanji": "日本",
          "kana": "にほん",
          "rubyHtml": "<ruby>日本<rt>にほん</rt></ruby>",
          "meaning": "日本",
          "morae": [
            "に",
            "ほ",
            "ん"
          ],
          "pitch": 2,
          "bridge": "日本联想"
        }
      ],
      "lecture": {
        "coreIdea": "「は」像聚光灯，先告诉听者本句谈谁；「です」把判断钉在句尾，所以“我是学生”是“我＋主题＋学生＋是”。",
        "englishAnalog": "英语 “I am a student.” → 日语「私は学生です」（把 be 动词放在最后）。",
        "formula": "名词1 は 名词2 です；名词1 は 名词2 ではありません／じゃありません。",
        "contrasts": [
          {
            "form": "AはBです",
            "sense": "身份或类别",
            "sample": "私は学生です。"
          },
          {
            "form": "AはBじゃありません",
            "sense": "礼貌否定",
            "sample": "友達は先生じゃありません。"
          },
          {
            "form": "AはBですか",
            "sense": "礼貌提问",
            "sample": "会社は日本ですか。"
          }
        ],
        "examples": [
          {
            "jp": "私は学生です。",
            "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>です。",
            "highlight": "は … です",
            "zh": "我是学生。"
          },
          {
            "jp": "友達は先生じゃありません。",
            "rubyHtml": "<ruby>友達<rt>ともだち</rt></ruby>は<ruby>先生<rt>せんせい</rt></ruby>じゃありません。",
            "highlight": "は … じゃありません",
            "zh": "朋友不是老师。"
          },
          {
            "jp": "会社は日本です。",
            "rubyHtml": "<ruby>会社<rt>かいしゃ</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>です。",
            "highlight": "は … です",
            "zh": "公司在日本。"
          }
        ],
        "tip": "「は」作助词读 wa；否定正式说「ではありません」，口语说「じゃありません」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "对应",
          "prompt": "“我是学生”选择自然日语。",
          "choices": [
            "私は学生です。",
            "私は先生です。",
            "友達は学生です。",
            "会社は日本です。"
          ],
          "answer": "私は学生です。",
          "note": "主题后用「は」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "私は学生です。"
        },
        {
          "type": "cloze",
          "meta": "否定",
          "prompt": "补成“朋友不是老师”。",
          "choices": [
            "先生じゃありません",
            "先生です",
            "先生ます",
            "先生じゃます"
          ],
          "answer": "先生じゃありません",
          "note": "「じゃありません」是否定句尾。",
          "sentenceBefore": "友達は",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>友達<rt>ともだち</rt></ruby>は",
          "rubyAfter": "。",
          "answerRuby": "<ruby>先生<rt>せんせい</rt></ruby>じゃありません",
          "translationHint": "朋友不是老师。",
          "audio": "友達は先生じゃありません。"
        },
        {
          "type": "choice",
          "meta": "助词",
          "prompt": "判断句中标记主题的助词。",
          "choices": [
            "は",
            "が",
            "を",
            "に"
          ],
          "answer": "は",
          "note": "主题助词是「は」。",
          "displayJp": "私は学生です。",
          "displayRuby": "私は学生です。",
          "audio": "私は学生です。"
        },
        {
          "type": "choice",
          "meta": "句尾",
          "prompt": "“公司在日本”选择正确句子。",
          "choices": [
            "会社は日本です。",
            "会社が日本をです。",
            "会社は日本をします。",
            "会社に日本です。"
          ],
          "answer": "会社は日本です。",
          "note": "名词判断句用「は…です」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "会社は日本です。"
        }
      ]
    },
    {
      "id": "g-02",
      "number": "02",
      "stage": "stage1",
      "level": "N5",
      "glyph": "は・が",
      "title": "主题与主语",
      "subtitle": "「は」负责话题和对比，「が」指出谁或什么。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "私",
          "kana": "わたし",
          "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>",
          "meaning": "我",
          "morae": [
            "わ",
            "た",
            "し"
          ],
          "pitch": 0,
          "bridge": "我联想"
        },
        {
          "kanji": "友達",
          "kana": "ともだち",
          "rubyHtml": "<ruby>友達<rt>ともだち</rt></ruby>",
          "meaning": "朋友",
          "morae": [
            "と",
            "も",
            "だ",
            "ち"
          ],
          "pitch": 0,
          "bridge": "朋友联想"
        },
        {
          "kanji": "猫",
          "kana": "ねこ",
          "rubyHtml": "<ruby>猫<rt>ねこ</rt></ruby>",
          "meaning": "猫",
          "morae": [
            "ね",
            "こ"
          ],
          "pitch": 1,
          "bridge": "猫联想"
        },
        {
          "kanji": "名前",
          "kana": "なまえ",
          "rubyHtml": "<ruby>名前<rt>なまえ</rt></ruby>",
          "meaning": "名字",
          "morae": [
            "な",
            "ま",
            "え"
          ],
          "pitch": 0,
          "bridge": "名字联想"
        },
        {
          "kanji": "誰",
          "kana": "だれ",
          "rubyHtml": "<ruby>誰<rt>だれ</rt></ruby>",
          "meaning": "谁",
          "morae": [
            "だ",
            "れ"
          ],
          "pitch": 1,
          "bridge": "谁联想"
        },
        {
          "kanji": "先生",
          "kana": "せんせい",
          "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>",
          "meaning": "老师",
          "morae": [
            "せ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 3,
          "bridge": "老师联想"
        }
      ],
      "lecture": {
        "coreIdea": "「は」是在说“至于这个话题”；「が」是在回答“到底是谁”。换助词，焦点就移动。",
        "englishAnalog": "英语 “As for me, I am a student.” 对应「私は学生です」；回答 “Who came?” 时用「誰が来ましたか」。",
        "formula": "话题：名词 は …；新信息主语：名词 が …；疑问词作主语常用 疑问词 が …。",
        "contrasts": [
          {
            "form": "私は学生です",
            "sense": "把我作为话题",
            "sample": "私は学生です。"
          },
          {
            "form": "私が学生です",
            "sense": "强调是我",
            "sample": "私が学生です。"
          },
          {
            "form": "猫がいます",
            "sense": "首次引入存在主体",
            "sample": "猫がいます。"
          },
          {
            "form": "猫はいます",
            "sense": "谈论或对比猫",
            "sample": "猫はいます。"
          }
        ],
        "examples": [
          {
            "jp": "私は学生ですが、友達は先生です。",
            "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>は<ruby>学生<rt>がくせい</rt></ruby>ですが、<ruby>友達<rt>ともだち</rt></ruby>は<ruby>先生<rt>せんせい</rt></ruby>です。",
            "highlight": "は … ですが",
            "zh": "我是学生，但朋友是老师。"
          },
          {
            "jp": "猫がいます。",
            "rubyHtml": "<ruby>猫<rt>ねこ</rt></ruby>がいます。",
            "highlight": "がいます",
            "zh": "有猫。"
          },
          {
            "jp": "名前は何ですか。",
            "rubyHtml": "<ruby>名前<rt>なまえ</rt></ruby>は<ruby>何<rt>なに</rt></ruby>ですか。",
            "highlight": "は … ですか",
            "zh": "名字是什么？"
          }
        ],
        "tip": "疑问词作主语优先考虑「が」；“至于A”用「は」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "主题",
          "prompt": "“至于我，我是学生”。",
          "choices": [
            "私は学生です。",
            "私が学生です。",
            "学生は私です。",
            "私を学生です。"
          ],
          "answer": "私は学生です。",
          "note": "话题对比用「は」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "私は学生です。"
        },
        {
          "type": "choice",
          "meta": "新信息",
          "prompt": "“有猫”。",
          "choices": [
            "猫がいます。",
            "猫はいます。",
            "猫をいます。",
            "猫にいます。"
          ],
          "answer": "猫がいます。",
          "note": "首次指出存在主体用「が」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "猫がいます。"
        },
        {
          "type": "cloze",
          "meta": "疑问",
          "prompt": "补成“名字是什么？”。",
          "choices": [
            "は何ですか",
            "を何ですか",
            "に何ですか",
            "で何ですか"
          ],
          "answer": "は何ですか",
          "note": "话题「名前」后接「は」。",
          "sentenceBefore": "名前",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>名前<rt>なまえ</rt></ruby>",
          "rubyAfter": "。",
          "answerRuby": "は<ruby>何<rt>なに</rt></ruby>ですか",
          "translationHint": "名字是什么？",
          "audio": "名前は何ですか。"
        },
        {
          "type": "choice",
          "meta": "强调",
          "prompt": "强调“是我”。",
          "choices": [
            "私が学生です。",
            "私は学生です。",
            "私を学生です。",
            "私に学生です。"
          ],
          "answer": "私が学生です。",
          "note": "焦点主语用「が」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "私が学生です。"
        }
      ]
    },
    {
      "id": "g-03",
      "number": "03",
      "stage": "stage1",
      "level": "N5",
      "glyph": "に・で・へ・を",
      "title": "地点与对象助词",
      "subtitle": "「に」定位存在或目的地，「で」表示动作地点，「へ」指方向，「を」标记对象。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "駅",
          "kana": "えき",
          "rubyHtml": "<ruby>駅<rt>えき</rt></ruby>",
          "meaning": "车站",
          "morae": [
            "え",
            "き"
          ],
          "pitch": 1,
          "bridge": "车站联想"
        },
        {
          "kanji": "学校",
          "kana": "がっこう",
          "rubyHtml": "<ruby>学校<rt>がっこう</rt></ruby>",
          "meaning": "学校",
          "morae": [
            "が",
            "っ",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "学校联想"
        },
        {
          "kanji": "家",
          "kana": "いえ",
          "rubyHtml": "<ruby>家<rt>いえ</rt></ruby>",
          "meaning": "家",
          "morae": [
            "い",
            "え"
          ],
          "pitch": 1,
          "bridge": "家联想"
        },
        {
          "kanji": "店",
          "kana": "みせ",
          "rubyHtml": "<ruby>店<rt>みせ</rt></ruby>",
          "meaning": "店",
          "morae": [
            "み",
            "せ"
          ],
          "pitch": 2,
          "bridge": "店联想"
        },
        {
          "kanji": "本",
          "kana": "ほん",
          "rubyHtml": "<ruby>本<rt>ほん</rt></ruby>",
          "meaning": "书",
          "morae": [
            "ほ",
            "ん"
          ],
          "pitch": 1,
          "bridge": "书联想"
        },
        {
          "kanji": "水",
          "kana": "みず",
          "rubyHtml": "<ruby>水<rt>みず</rt></ruby>",
          "meaning": "水",
          "morae": [
            "み",
            "ず"
          ],
          "pitch": 1,
          "bridge": "水联想"
        }
      ],
      "lecture": {
        "coreIdea": "把助词想成地图图钉：「に」钉住存在或目的地，「で」圈动作现场，「へ」画方向箭头，「を」圈动作对象。",
        "englishAnalog": "英语 “go to the station / read a book at school” → 「駅に行く」「学校で本を読む」。",
        "formula": "存在地点 名词 に あります／います；动作地点 名词 で 动词；方向 名词 へ／に 行く・来る；对象 名词 を 动词。",
        "contrasts": [
          {
            "form": "駅に行く",
            "sense": "目的地",
            "sample": "駅に行きます。"
          },
          {
            "form": "学校で読む",
            "sense": "动作地点",
            "sample": "学校で本を読みます。"
          },
          {
            "form": "家へ帰る",
            "sense": "方向",
            "sample": "家へ帰ります。"
          },
          {
            "form": "水を飲む",
            "sense": "动作对象",
            "sample": "水を飲みます。"
          }
        ],
        "examples": [
          {
            "jp": "駅に行きます。",
            "rubyHtml": "<ruby>駅<rt>えき</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。",
            "highlight": "に行きます",
            "zh": "去车站。"
          },
          {
            "jp": "学校で本を読みます。",
            "rubyHtml": "<ruby>学校<rt>がっこう</rt></ruby>で<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。",
            "highlight": "で … を … ます",
            "zh": "在学校读书。"
          },
          {
            "jp": "家へ帰ります。",
            "rubyHtml": "<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>ります。",
            "highlight": "へ帰ります",
            "zh": "回家。"
          }
        ],
        "tip": "「へ」作方向助词读 e；存在用「に」，动作地点用「で」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "目的地",
          "prompt": "“去车站”。",
          "choices": [
            "駅に行きます。",
            "駅で行きます。",
            "駅を行きます。",
            "駅が行きます。"
          ],
          "answer": "駅に行きます。",
          "note": "移动目的地用「に」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "駅に行きます。"
        },
        {
          "type": "cloze",
          "meta": "动作地点",
          "prompt": "补成“在学校读书”。",
          "choices": [
            "で",
            "に",
            "へ",
            "を"
          ],
          "answer": "で",
          "note": "动作地点用「で」。",
          "sentenceBefore": "学校",
          "sentenceAfter": "本を読みます。",
          "rubyBefore": "<ruby>学校<rt>がっこう</rt></ruby>",
          "rubyAfter": "<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。",
          "answerRuby": "で",
          "translationHint": "在学校读书。",
          "audio": "学校で本を読みます。"
        },
        {
          "type": "choice",
          "meta": "对象",
          "prompt": "“喝水”。",
          "choices": [
            "水を飲みます。",
            "水に飲みます。",
            "水で飲みます。",
            "水へ飲みます。"
          ],
          "answer": "水を飲みます。",
          "note": "对象后接「を」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "水を飲みます。"
        },
        {
          "type": "choice",
          "meta": "方向",
          "prompt": "“回家”强调方向。",
          "choices": [
            "家へ帰ります。",
            "家で帰ります。",
            "家を帰ります。",
            "家が帰ります。"
          ],
          "answer": "家へ帰ります。",
          "note": "方向箭头用「へ」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "家へ帰ります。"
        }
      ]
    },
    {
      "id": "g-04",
      "number": "04",
      "stage": "stage1",
      "level": "N5",
      "glyph": "ます形",
      "title": "礼貌现在时",
      "subtitle": "动词用「ます」表达礼貌非过去，形容词用「です」收束。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "吃联想"
        },
        {
          "kanji": "飲む",
          "kana": "のむ",
          "rubyHtml": "<ruby>飲む<rt>のむ</rt></ruby>",
          "meaning": "喝",
          "morae": [
            "の",
            "む"
          ],
          "pitch": 1,
          "bridge": "喝联想"
        },
        {
          "kanji": "行く",
          "kana": "いく",
          "rubyHtml": "<ruby>行く<rt>いく</rt></ruby>",
          "meaning": "去",
          "morae": [
            "い",
            "く"
          ],
          "pitch": 1,
          "bridge": "去联想"
        },
        {
          "kanji": "見る",
          "kana": "みる",
          "rubyHtml": "<ruby>見る<rt>みる</rt></ruby>",
          "meaning": "看",
          "morae": [
            "み",
            "る"
          ],
          "pitch": 1,
          "bridge": "看联想"
        },
        {
          "kanji": "高い",
          "kana": "たかい",
          "rubyHtml": "<ruby>高い<rt>たかい</rt></ruby>",
          "meaning": "贵/高",
          "morae": [
            "た",
            "か",
            "い"
          ],
          "pitch": 2,
          "bridge": "贵/高联想"
        },
        {
          "kanji": "元気",
          "kana": "げんき",
          "rubyHtml": "<ruby>元気<rt>げんき</rt></ruby>",
          "meaning": "精神好",
          "morae": [
            "げ",
            "ん",
            "き"
          ],
          "pitch": 1,
          "bridge": "精神好联想"
        }
      ],
      "lecture": {
        "coreIdea": "「ます」是礼貌的非过去形式，可说习惯或将来；形容词不变成ます，直接用「です」。",
        "englishAnalog": "英语 “I eat / I will eat” 常靠时间词区分，日语「食べます」两者都能表达，礼貌感来自「ます」。",
        "formula": "五段词尾う段→い段＋ます；一段去る＋ます；する→します；来る→来ます；い形容词／な形容词＋です。",
        "contrasts": [
          {
            "form": "食べます",
            "sense": "礼貌非过去",
            "sample": "毎日食べます。"
          },
          {
            "form": "食べません",
            "sense": "礼貌否定",
            "sample": "今日は食べません。"
          },
          {
            "form": "高いです",
            "sense": "い形容词礼貌句",
            "sample": "この本は高いです。"
          }
        ],
        "examples": [
          {
            "jp": "毎日ご飯を食べます。",
            "rubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べます。",
            "highlight": "食べます",
            "zh": "每天吃饭。"
          },
          {
            "jp": "水を飲みます。",
            "rubyHtml": "<ruby>水<rt>みず</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
            "highlight": "飲みます",
            "zh": "喝水。"
          },
          {
            "jp": "この本は高いです。",
            "rubyHtml": "この<ruby>本<rt>ほん</rt></ruby>は<ruby>高<rt>たか</rt></ruby>いです。",
            "highlight": "高いです",
            "zh": "这本书很贵。"
          }
        ],
        "tip": "い形容词的「い」不能删掉；「高いです」正确，「高です」错误。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "礼貌形",
          "prompt": "“吃”的礼貌非过去。",
          "choices": [
            "食べます",
            "食べました",
            "食べない",
            "食べれば"
          ],
          "answer": "食べます",
          "note": "礼貌非过去用「ます」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "食べます"
        },
        {
          "type": "cloze",
          "meta": "形容词",
          "prompt": "补成“这本书很贵”。",
          "choices": [
            "高いです",
            "高です",
            "高います",
            "高くます"
          ],
          "answer": "高いです",
          "note": "い形容词保留「い」。",
          "sentenceBefore": "この本は",
          "sentenceAfter": "。",
          "rubyBefore": "この<ruby>本<rt>ほん</rt></ruby>は",
          "rubyAfter": "。",
          "answerRuby": "<ruby>高<rt>たか</rt></ruby>いです",
          "translationHint": "这本书很贵。",
          "audio": "この本は高いです。"
        },
        {
          "type": "choice",
          "meta": "动词",
          "prompt": "“喝水”的礼貌表达。",
          "choices": [
            "水を飲みます。",
            "水を飲みました。",
            "水を飲まない。",
            "水を飲めば。"
          ],
          "answer": "水を飲みます。",
          "note": "习惯或将来动作可用「ます」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "水を飲みます。"
        },
        {
          "type": "choice",
          "meta": "な形容词",
          "prompt": "“精神很好”。",
          "choices": [
            "元気です。",
            "元気ます。",
            "元気をです。",
            "元気にです。"
          ],
          "answer": "元気です。",
          "note": "な形容词接「です」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "元気です。"
        }
      ]
    },
    {
      "id": "gx-n5-1",
      "stage": "stage1",
      "level": "N5",
      "glyph": "たい",
      "title": "愿望与许可",
      "subtitle": "表达想做、可以做与禁止做",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "映画",
          "kana": "えいが",
          "rubyHtml": "<ruby>映画<rt>えいが</rt></ruby>",
          "meaning": "电影",
          "morae": [
            "え",
            "い",
            "が"
          ],
          "pitch": 1,
          "bridge": "影像"
        },
        {
          "kanji": "旅行",
          "kana": "りょこう",
          "rubyHtml": "<ruby>旅行<rt>りょこう</rt></ruby>",
          "meaning": "旅行",
          "morae": [
            "りょ",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "旅途"
        },
        {
          "kanji": "写真",
          "kana": "しゃしん",
          "rubyHtml": "<ruby>写真<rt>しゃしん</rt></ruby>",
          "meaning": "照片",
          "morae": [
            "しゃ",
            "し",
            "ん"
          ],
          "pitch": 0,
          "bridge": "相片"
        },
        {
          "kanji": "入る",
          "kana": "はいる",
          "rubyHtml": "<ruby>入る<rt>はいる</rt></ruby>",
          "meaning": "进入",
          "morae": [
            "は",
            "い",
            "る"
          ],
          "pitch": 1,
          "bridge": "进入"
        },
        {
          "kanji": "触る",
          "kana": "さわる",
          "rubyHtml": "<ruby>触る<rt>さわる</rt></ruby>",
          "meaning": "触摸",
          "morae": [
            "さ",
            "わ",
            "る"
          ],
          "pitch": 0,
          "bridge": "伸手"
        },
        {
          "kanji": "休む",
          "kana": "やすむ",
          "rubyHtml": "<ruby>休む<rt>やすむ</rt></ruby>",
          "meaning": "休息",
          "morae": [
            "や",
            "す",
            "む"
          ],
          "pitch": 0,
          "bridge": "暂停"
        }
      ],
      "lecture": {
        "coreIdea": "「たい」把自己的愿望放在句尾；「てもいい」给许可；「てはいけない」划出禁止线。三者都接动词て形或ます形词干，语气方向完全不同。",
        "englishAnalog": "want to do 对应「〜たい」，may do 对应「〜てもいい」，must not do 对应「〜てはいけない」。",
        "formula": "动词ます形去ます＋たい；动词て形＋もいい；动词て形＋はいけない。",
        "contrasts": [
          {
            "form": "映画を見たい",
            "sense": "说话人的愿望",
            "sample": "今日は映画を見たいです。"
          },
          {
            "form": "入ってもいい",
            "sense": "许可",
            "sample": "ここに入ってもいいです。"
          },
          {
            "form": "触ってはいけない",
            "sense": "禁止",
            "sample": "展示品に触ってはいけません。"
          },
          {
            "form": "休みたい",
            "sense": "想休息",
            "sample": "少し休みたいです。"
          }
        ],
        "examples": [
          {
            "jp": "今日は映画を見たいです。",
            "rubyHtml": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>たいです。",
            "highlight": "見たいです",
            "zh": "今天想看电影。"
          },
          {
            "jp": "ここで写真を撮ってもいいです。",
            "rubyHtml": "ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいです。",
            "highlight": "撮ってもいいです",
            "zh": "可以在这里拍照。"
          },
          {
            "jp": "展示品に触ってはいけません。",
            "rubyHtml": "<ruby>展示品<rt>てんじひん</rt></ruby>に<ruby>触<rt>さわ</rt></ruby>ってはいけません。",
            "highlight": "触ってはいけません",
            "zh": "不可以触摸展品。"
          }
        ],
        "tip": "「たい」只表达说话人愿望；询问对方愿望时用「たいですか」，不要替对方断言。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "愿望",
          "prompt": "“我想去旅行”应选哪句？",
          "choices": [
            "旅行に行きたいです。",
            "旅行に行ってもいいです。",
            "旅行に行ってはいけません。",
            "旅行を行きます。"
          ],
          "answer": "旅行に行きたいです。",
          "note": "ます形去ます接「たい」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "旅行に行きたいです。"
        },
        {
          "type": "cloze",
          "meta": "许可",
          "prompt": "补成“可以在这里休息”。",
          "choices": [
            "休んでもいいです",
            "休みたいです",
            "休んではいけません",
            "休むです"
          ],
          "answer": "休んでもいいです",
          "note": "许可用「て形＋もいい」。",
          "sentenceBefore": "ここで",
          "sentenceAfter": "。",
          "rubyBefore": "ここで",
          "rubyAfter": "。",
          "answerRuby": "休んでもいいです",
          "translationHint": "可以在这里休息。",
          "audio": "ここで休んでもいいです。"
        },
        {
          "type": "star_order",
          "meta": "禁止",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "展示品は",
          "suffix": "。",
          "rubyPrefix": "展示品は",
          "rubySuffix": "。",
          "tokens": [
            "触って",
            "絶対に",
            "手で",
            "はいけません"
          ],
          "answerOrder": [
            "手で",
            "絶対に",
            "触って",
            "はいけません"
          ],
          "starIndex": 1,
          "audio": "展示品は手で絶対に触ってはいけません。",
          "note": "禁止触摸展示品。"
        },
        {
          "type": "dissect",
          "meta": "辨析",
          "prompt": "判断句末表达的功能。",
          "segments": [
            {
              "text": "ここに入っても",
              "ruby": "ここに<ruby>入<rt>はい</rt></ruby>っても",
              "role": "plain",
              "tag": "前项许可"
            },
            {
              "text": "いいです。",
              "ruby": "いいです。",
              "role": "core",
              "tag": "许可"
            }
          ],
          "choices": [
            "允许进入",
            "想进入",
            "禁止进入",
            "已经进入"
          ],
          "answer": "允许进入",
          "note": "「てもいい」表示许可。",
          "audio": "ここに入ってもいいです。"
        }
      ],
      "number": "05"
    },
    {
      "id": "gx-n5-2",
      "stage": "stage1",
      "level": "N5",
      "glyph": "より",
      "title": "比较与最高级",
      "subtitle": "比较两项并锁定“一番”",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "春",
          "kana": "はる",
          "rubyHtml": "<ruby>春<rt>はる</rt></ruby>",
          "meaning": "春天",
          "morae": [
            "は",
            "る"
          ],
          "pitch": 1,
          "bridge": "春风"
        },
        {
          "kanji": "夏",
          "kana": "なつ",
          "rubyHtml": "<ruby>夏<rt>なつ</rt></ruby>",
          "meaning": "夏天",
          "morae": [
            "な",
            "つ"
          ],
          "pitch": 0,
          "bridge": "夏日"
        },
        {
          "kanji": "冬",
          "kana": "ふゆ",
          "rubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>",
          "meaning": "冬天",
          "morae": [
            "ふ",
            "ゆ"
          ],
          "pitch": 0,
          "bridge": "冬雪"
        },
        {
          "kanji": "季節",
          "kana": "きせつ",
          "rubyHtml": "<ruby>季節<rt>きせつ</rt></ruby>",
          "meaning": "季节",
          "morae": [
            "き",
            "せ",
            "つ"
          ],
          "pitch": 1,
          "bridge": "时节"
        },
        {
          "kanji": "好き",
          "kana": "すき",
          "rubyHtml": "<ruby>好き<rt>すき</rt></ruby>",
          "meaning": "喜欢",
          "morae": [
            "す",
            "き"
          ],
          "pitch": 2,
          "bridge": "偏好"
        },
        {
          "kanji": "暖かい",
          "kana": "あたたかい",
          "rubyHtml": "<ruby>暖かい<rt>あたたかい</rt></ruby>",
          "meaning": "暖和",
          "morae": [
            "あ",
            "た",
            "た",
            "か",
            "い"
          ],
          "pitch": 4,
          "bridge": "温暖"
        }
      ],
      "lecture": {
        "coreIdea": "「より」把后面的形容词基准钉在B上；「どちらが」先问二选一；范围扩大到三项以上，就用「一番」。",
        "englishAnalog": "A is more … than B 对应「AはBより…」，Which is …, A or B? 对应「AとBとどちらが…」，the most 对应「一番」。",
        "formula": "AはBより＋形容词；AとBとどちらが＋形容词ですか；范围＋で＋何が一番＋形容词ですか。",
        "contrasts": [
          {
            "form": "春は冬より暖かい",
            "sense": "A比B…",
            "sample": "春は冬より暖かいです。"
          },
          {
            "form": "春と夏とどちらが好き",
            "sense": "二者比较提问",
            "sample": "春と夏とどちらが好きですか。"
          },
          {
            "form": "季節で春が一番好き",
            "sense": "范围最高级",
            "sample": "季節で春が一番好きです。"
          },
          {
            "form": "どちらも好き",
            "sense": "两者都喜欢",
            "sample": "春も夏も好きです。"
          }
        ],
        "examples": [
          {
            "jp": "春は冬より暖かいです。",
            "rubyHtml": "<ruby>春<rt>はる</rt></ruby>は<ruby>冬<rt>ふゆ</rt></ruby>より<ruby>暖<rt>あたた</rt></ruby>かいです。",
            "highlight": "冬より暖かい",
            "zh": "春比冬暖和。"
          },
          {
            "jp": "春と夏とどちらが好きですか。",
            "rubyHtml": "<ruby>春<rt>はる</rt></ruby>と<ruby>夏<rt>なつ</rt></ruby>とどちらが<ruby>好<rt>す</rt></ruby>きですか。",
            "highlight": "どちらが好きですか",
            "zh": "春和夏更喜欢哪个？"
          },
          {
            "jp": "季節で春が一番好きです。",
            "rubyHtml": "<ruby>季節<rt>きせつ</rt></ruby>で<ruby>春<rt>はる</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きです。",
            "highlight": "一番好きです",
            "zh": "在季节中最喜欢春天。"
          }
        ],
        "tip": "最高级范围用「で」标记；「より」后面才是比较基准，别把A、B顺序倒置。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "比较",
          "prompt": "“春比冬暖和”应选哪句？",
          "choices": [
            "春は冬より暖かいです。",
            "春は冬が暖かいです。",
            "春より冬は暖かいです。",
            "春を冬より暖かいです。"
          ],
          "answer": "春は冬より暖かいです。",
          "note": "AはBより…的B是基准。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "春は冬より暖かいです。"
        },
        {
          "type": "cloze",
          "meta": "二选一",
          "prompt": "补出正确疑问句。",
          "choices": [
            "どちらが好きですか",
            "一番好きです",
            "より好きです",
            "何が好きですか"
          ],
          "answer": "どちらが好きですか",
          "note": "二者比较用「どちらが」。",
          "sentenceBefore": "春と夏と",
          "sentenceAfter": "。",
          "rubyBefore": "春と夏と",
          "rubyAfter": "。",
          "answerRuby": "どちらが好きですか",
          "translationHint": "春和夏更喜欢哪个？",
          "audio": "春と夏とどちらが好きですか。"
        },
        {
          "type": "star_order",
          "meta": "最高级",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "季節で",
          "suffix": "。",
          "rubyPrefix": "季節で",
          "rubySuffix": "。",
          "tokens": [
            "好き",
            "春が",
            "です",
            "一番"
          ],
          "answerOrder": [
            "春が",
            "一番",
            "好き",
            "です"
          ],
          "starIndex": 1,
          "audio": "季節で春が一番好きです。",
          "note": "季节中最喜欢春天。"
        },
        {
          "type": "dissect",
          "meta": "结构",
          "prompt": "找出最高级范围和结论。",
          "segments": [
            {
              "text": "季節で",
              "ruby": "<ruby>季節<rt>きせつ</rt></ruby>で",
              "role": "cause",
              "tag": "比较范围"
            },
            {
              "text": "春が",
              "ruby": "<ruby>春<rt>はる</rt></ruby>が",
              "role": "subject",
              "tag": "最高对象"
            },
            {
              "text": "一番好きです。",
              "ruby": "<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きです。",
              "role": "core",
              "tag": "最高级结论"
            }
          ],
          "choices": [
            "春在季节中最喜欢",
            "冬比春暖和",
            "春和夏二选一",
            "所有季节都一样"
          ],
          "answer": "春在季节中最喜欢",
          "note": "「で」范围加「一番」结论。",
          "audio": "季節で春が一番好きです。"
        }
      ],
      "number": "06"
    },
    {
      "id": "g-05",
      "number": "07",
      "stage": "stage1",
      "level": "N4",
      "glyph": "て形",
      "title": "て形音便与串联",
      "subtitle": "て形连接动作、请求和进行时，五段词尾发生音便。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "書く",
          "kana": "かく",
          "rubyHtml": "<ruby>書く<rt>かく</rt></ruby>",
          "meaning": "写",
          "morae": [
            "か",
            "く"
          ],
          "pitch": 1,
          "bridge": "写联想"
        },
        {
          "kanji": "話す",
          "kana": "はなす",
          "rubyHtml": "<ruby>話す<rt>はなす</rt></ruby>",
          "meaning": "说",
          "morae": [
            "は",
            "な",
            "す"
          ],
          "pitch": 1,
          "bridge": "说联想"
        },
        {
          "kanji": "読む",
          "kana": "よむ",
          "rubyHtml": "<ruby>読む<rt>よむ</rt></ruby>",
          "meaning": "读",
          "morae": [
            "よ",
            "む"
          ],
          "pitch": 1,
          "bridge": "读联想"
        },
        {
          "kanji": "待つ",
          "kana": "まつ",
          "rubyHtml": "<ruby>待つ<rt>まつ</rt></ruby>",
          "meaning": "等待",
          "morae": [
            "ま",
            "つ"
          ],
          "pitch": 1,
          "bridge": "等待联想"
        },
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "吃联想"
        },
        {
          "kanji": "先生",
          "kana": "せんせい",
          "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>",
          "meaning": "老师",
          "morae": [
            "せ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 3,
          "bridge": "老师联想"
        }
      ],
      "lecture": {
        "coreIdea": "て形像接头，能串动作，也能接「ください」「いる」。五段口诀：う/つ/る→って、む/ぶ/ぬ→んで、く/ぐ→いて/いで、す→して。",
        "englishAnalog": "英语动词加 -ing，日语动词变「て形」就能串联动作、表请求和进行时。",
        "formula": "五段：う・つ・る→って，む・ぶ・ぬ→んで，く→いて，ぐ→いで，す→して；一段去る＋て；する→して；来る→来て。",
        "contrasts": [
          {
            "form": "書いて",
            "sense": "く结尾",
            "sample": "書いてください。"
          },
          {
            "form": "読んで",
            "sense": "む结尾",
            "sample": "読んでいます。"
          },
          {
            "form": "話して",
            "sense": "す结尾",
            "sample": "話してください。"
          },
          {
            "form": "食べて",
            "sense": "一段去る＋て",
            "sample": "食べてください。"
          }
        ],
        "examples": [
          {
            "jp": "手紙を書いています。",
            "rubyHtml": "<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>書<rt>か</rt></ruby>いています。",
            "highlight": "書いて",
            "zh": "正在写信。"
          },
          {
            "jp": "先生と話して、待ちます。",
            "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>と<ruby>話<rt>はな</rt></ruby>して、<ruby>待<rt>ま</rt></ruby>ちます。",
            "highlight": "話して",
            "zh": "和老师说话后等待。"
          },
          {
            "jp": "ご飯を食べてください。",
            "rubyHtml": "ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べてください。",
            "highlight": "食べてください",
            "zh": "请吃饭。"
          }
        ],
        "tip": "「行く」是特例，て形为「行って」，不是「行いて」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "音便",
          "prompt": "「書く」的て形。",
          "choices": [
            "書いて",
            "書きて",
            "書んで",
            "書った"
          ],
          "answer": "書いて",
          "note": "く结尾变「いて」。",
          "displayJp": "書く",
          "displayRuby": "書く",
          "audio": "書く"
        },
        {
          "type": "cloze",
          "meta": "请求",
          "prompt": "补成“请吃饭”。",
          "choices": [
            "食べてください",
            "食べますください",
            "食べるください",
            "食べないください"
          ],
          "answer": "食べてください",
          "note": "「てください」表示请求。",
          "sentenceBefore": "ご飯を",
          "sentenceAfter": "。",
          "rubyBefore": "ご<ruby>飯<rt>はん</rt></ruby>を",
          "rubyAfter": "。",
          "answerRuby": "<ruby>食<rt>た</rt></ruby>べてください",
          "translationHint": "请吃饭。",
          "audio": "ご飯を食べてください。"
        },
        {
          "type": "choice",
          "meta": "音便",
          "prompt": "「読む」的て形。",
          "choices": [
            "読んで",
            "読いて",
            "読みて",
            "読って"
          ],
          "answer": "読んで",
          "note": "む结尾变「んで」。",
          "displayJp": "読む",
          "displayRuby": "読む",
          "audio": "読む"
        },
        {
          "type": "choice",
          "meta": "一段",
          "prompt": "「食べる」的て形。",
          "choices": [
            "食べて",
            "食べって",
            "食んで",
            "食いて"
          ],
          "answer": "食べて",
          "note": "一段动词去る加「て」。",
          "displayJp": "食べる",
          "displayRuby": "食べる",
          "audio": "食べる"
        }
      ]
    },
    {
      "id": "g-06",
      "number": "08",
      "stage": "stage1",
      "level": "N4",
      "glyph": "ている・てみる",
      "title": "四种て形复合",
      "subtitle": "「ている」看进行或状态，「てみる」尝试，「てしまう」遗憾完成，「ておく」预先准备。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "勉強する",
          "kana": "べんきょうする",
          "rubyHtml": "<ruby>勉強する<rt>べんきょうする</rt></ruby>",
          "meaning": "学习",
          "morae": [
            "べ",
            "ん",
            "き",
            "ょ",
            "う",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "学习联想"
        },
        {
          "kanji": "読む",
          "kana": "よむ",
          "rubyHtml": "<ruby>読む<rt>よむ</rt></ruby>",
          "meaning": "读",
          "morae": [
            "よ",
            "む"
          ],
          "pitch": 1,
          "bridge": "读联想"
        },
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "吃联想"
        },
        {
          "kanji": "忘れる",
          "kana": "わすれる",
          "rubyHtml": "<ruby>忘れる<rt>わすれる</rt></ruby>",
          "meaning": "忘记",
          "morae": [
            "わ",
            "す",
            "れ",
            "る"
          ],
          "pitch": 0,
          "bridge": "忘记联想"
        },
        {
          "kanji": "準備する",
          "kana": "じゅんびする",
          "rubyHtml": "<ruby>準備する<rt>じゅんびする</rt></ruby>",
          "meaning": "准备",
          "morae": [
            "じ",
            "ゅ",
            "ん",
            "び",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "准备联想"
        },
        {
          "kanji": "明日",
          "kana": "あした",
          "rubyHtml": "<ruby>明日<rt>あした</rt></ruby>",
          "meaning": "明天",
          "morae": [
            "あ",
            "し",
            "た"
          ],
          "pitch": 2,
          "bridge": "明天联想"
        }
      ],
      "lecture": {
        "coreIdea": "同一节て形接不同补语，镜头就换了：正在发生、试试看、做完懊悔、先做留着。",
        "englishAnalog": "英语 “be doing / try to / have done unfortunately / do in advance” 分别压缩成「ている／てみる／てしまう／ておく」。",
        "formula": "动词て形＋いる／みる／しまう／おく；过去礼貌分别接「ました」。",
        "contrasts": [
          {
            "form": "勉強しています",
            "sense": "正在学习",
            "sample": "今、勉強しています。"
          },
          {
            "form": "読んでみます",
            "sense": "试着阅读",
            "sample": "この本を読んでみます。"
          },
          {
            "form": "忘れてしまいました",
            "sense": "完成且遗憾",
            "sample": "約束を忘れてしまいました。"
          },
          {
            "form": "準備しておきます",
            "sense": "提前准备",
            "sample": "明日の準備をしておきます。"
          }
        ],
        "examples": [
          {
            "jp": "今、勉強しています。",
            "rubyHtml": "<ruby>今<rt>いま</rt></ruby>、<ruby>勉強<rt>べんきょう</rt></ruby>しています。",
            "highlight": "ています",
            "zh": "现在正在学习。"
          },
          {
            "jp": "この本を読んでみます。",
            "rubyHtml": "この<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んでみます。",
            "highlight": "てみます",
            "zh": "试着读这本书。"
          },
          {
            "jp": "明日の準備をしておきます。",
            "rubyHtml": "<ruby>明日<rt>あした</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>をしておきます。",
            "highlight": "ておきます",
            "zh": "提前准备明天的事项。"
          }
        ],
        "tip": "瞬间动词接「ている」常表示结果状态，如「知っています」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "进行",
          "prompt": "“正在学习”。",
          "choices": [
            "勉強しています",
            "勉強してみます",
            "勉強してしまいます",
            "勉強しておきます"
          ],
          "answer": "勉強しています",
          "note": "「ている」表示进行。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "勉強しています"
        },
        {
          "type": "cloze",
          "meta": "尝试",
          "prompt": "补成“试着读这本书”。",
          "choices": [
            "読んでみます",
            "読んでいます",
            "読んでおきます",
            "読んでしまいます"
          ],
          "answer": "読んでみます",
          "note": "「てみる」表示尝试。",
          "sentenceBefore": "この本を",
          "sentenceAfter": "。",
          "rubyBefore": "この<ruby>本<rt>ほん</rt></ruby>を",
          "rubyAfter": "。",
          "answerRuby": "<ruby>読<rt>よ</rt></ruby>んでみます",
          "translationHint": "试着读这本书。",
          "audio": "この本を読んでみます。"
        },
        {
          "type": "choice",
          "meta": "预先",
          "prompt": "“提前准备明天的事项”。",
          "choices": [
            "明日の準備をしておきます。",
            "明日の準備をしています。",
            "明日の準備をしてみます。",
            "明日の準備をしてしまいます。"
          ],
          "answer": "明日の準備をしておきます。",
          "note": "「ておく」表示预先做。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "明日の準備をしておきます。"
        },
        {
          "type": "choice",
          "meta": "遗憾",
          "prompt": "“忘记约定了”带遗憾。",
          "choices": [
            "約束を忘れてしまいました。",
            "約束を忘れてみました。",
            "約束を忘れておきました。",
            "約束を忘れています。"
          ],
          "answer": "約束を忘れてしまいました。",
          "note": "「てしまう」可表达遗憾。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "約束を忘れてしまいました。"
        }
      ]
    },
    {
      "id": "g-07",
      "number": "09",
      "stage": "stage1",
      "level": "N4",
      "glyph": "ない・た・ば・たら",
      "title": "否定、过去与条件",
      "subtitle": "先掌握ない形和た形，再选择「ば」的一般条件或「たら」的先后条件。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "行く",
          "kana": "いく",
          "rubyHtml": "<ruby>行く<rt>いく</rt></ruby>",
          "meaning": "去",
          "morae": [
            "い",
            "く"
          ],
          "pitch": 1,
          "bridge": "去联想"
        },
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "吃联想"
        },
        {
          "kanji": "読む",
          "kana": "よむ",
          "rubyHtml": "<ruby>読む<rt>よむ</rt></ruby>",
          "meaning": "读",
          "morae": [
            "よ",
            "む"
          ],
          "pitch": 1,
          "bridge": "读联想"
        },
        {
          "kanji": "時間",
          "kana": "じかん",
          "rubyHtml": "<ruby>時間<rt>じかん</rt></ruby>",
          "meaning": "时间",
          "morae": [
            "じ",
            "か",
            "ん"
          ],
          "pitch": 1,
          "bridge": "时间联想"
        },
        {
          "kanji": "雨",
          "kana": "あめ",
          "rubyHtml": "<ruby>雨<rt>あめ</rt></ruby>",
          "meaning": "雨",
          "morae": [
            "あ",
            "め"
          ],
          "pitch": 1,
          "bridge": "雨联想"
        },
        {
          "kanji": "休む",
          "kana": "やすむ",
          "rubyHtml": "<ruby>休む<rt>やすむ</rt></ruby>",
          "meaning": "休息",
          "morae": [
            "や",
            "す",
            "む"
          ],
          "pitch": 1,
          "bridge": "休息联想"
        }
      ],
      "lecture": {
        "coreIdea": "「ない」暂停动作，「た」封存已完成；「ば」偏一般条件，「たら」常带“先发生这件事，再……”的顺序。",
        "englishAnalog": "英语 “if you have time” 对应「時間があれば」， “when you finish reading” 对应「読んだら」。",
        "formula": "五段ない形：う段→あ段＋ない；一段去る＋ない；た形按て形把て→た、で→だ；ば：え段＋ば；たら：た形＋ら。",
        "contrasts": [
          {
            "form": "行かない",
            "sense": "否定",
            "sample": "今日は行かない。"
          },
          {
            "form": "時間があれば",
            "sense": "一般假设",
            "sample": "時間があれば、行きます。"
          },
          {
            "form": "読んだら",
            "sense": "完成后再做",
            "sample": "読んだら、休みます。"
          }
        ],
        "examples": [
          {
            "jp": "今日は行かない。",
            "rubyHtml": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>行<rt>い</rt></ruby>かない。",
            "highlight": "行かない",
            "zh": "今天不去。"
          },
          {
            "jp": "本を読んだら、休みます。",
            "rubyHtml": "<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>んだら、<ruby>休<rt>やす</rt></ruby>みます。",
            "highlight": "読んだら",
            "zh": "读完书就休息。"
          },
          {
            "jp": "時間があれば、行きます。",
            "rubyHtml": "<ruby>時間<rt>じかん</rt></ruby>があれば、<ruby>行<rt>い</rt></ruby>きます。",
            "highlight": "あれば",
            "zh": "有时间就去。"
          }
        ],
        "tip": "「行く」的否定是「行かない」，条件是「行けば」，不要写成「行きば」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "否定",
          "prompt": "「行く」的ない形。",
          "choices": [
            "行かない",
            "行きない",
            "行くない",
            "行けない"
          ],
          "answer": "行かない",
          "note": "五段う段变あ段加「ない」。",
          "displayJp": "行く",
          "displayRuby": "行く",
          "audio": "行く"
        },
        {
          "type": "cloze",
          "meta": "过去条件",
          "prompt": "补成“读完书就休息”。",
          "choices": [
            "読んだら",
            "読めば",
            "読まない",
            "読んで"
          ],
          "answer": "読んだら",
          "note": "た形加「ら」表示先后。",
          "sentenceBefore": "本を",
          "sentenceAfter": "、休みます。",
          "rubyBefore": "<ruby>本<rt>ほん</rt></ruby>を",
          "rubyAfter": "、<ruby>休<rt>やす</rt></ruby>みます。",
          "answerRuby": "<ruby>読<rt>よ</rt></ruby>んだら",
          "translationHint": "读完书就休息。",
          "audio": "本を読んだら、休みます。"
        },
        {
          "type": "choice",
          "meta": "一般条件",
          "prompt": "“有时间就去”。",
          "choices": [
            "時間があれば、行きます。",
            "時間があったら、行きます。",
            "時間をあれば、行きます。",
            "時間がないば、行きます。"
          ],
          "answer": "時間があれば、行きます。",
          "note": "「ば」表达一般假设。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "時間があれば、行きます。"
        },
        {
          "type": "choice",
          "meta": "名词条件",
          "prompt": "“下雨的话不去”。",
          "choices": [
            "雨なら、行きません。",
            "雨を、行きません。",
            "雨で、行きます。",
            "雨が、行きます。"
          ],
          "answer": "雨なら、行きません。",
          "note": "名词条件用「なら」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "雨なら、行きません。"
        }
      ]
    },
    {
      "id": "g-08",
      "number": "10",
      "stage": "stage1",
      "level": "N4",
      "glyph": "授受・被动・使役",
      "title": "授受与被动使役",
      "subtitle": "授受看恩惠方向，被动看承受影响，使役看谁让谁做。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "友達",
          "kana": "ともだち",
          "rubyHtml": "<ruby>友達<rt>ともだち</rt></ruby>",
          "meaning": "朋友",
          "morae": [
            "と",
            "も",
            "だ",
            "ち"
          ],
          "pitch": 0,
          "bridge": "朋友联想"
        },
        {
          "kanji": "先生",
          "kana": "せんせい",
          "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>",
          "meaning": "老师",
          "morae": [
            "せ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 3,
          "bridge": "老师联想"
        },
        {
          "kanji": "本",
          "kana": "ほん",
          "rubyHtml": "<ruby>本<rt>ほん</rt></ruby>",
          "meaning": "书",
          "morae": [
            "ほ",
            "ん"
          ],
          "pitch": 1,
          "bridge": "书联想"
        },
        {
          "kanji": "私",
          "kana": "わたし",
          "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>",
          "meaning": "我",
          "morae": [
            "わ",
            "た",
            "し"
          ],
          "pitch": 0,
          "bridge": "我联想"
        },
        {
          "kanji": "母",
          "kana": "はは",
          "rubyHtml": "<ruby>母<rt>はは</rt></ruby>",
          "meaning": "母亲",
          "morae": [
            "は",
            "は"
          ],
          "pitch": 1,
          "bridge": "母亲联想"
        },
        {
          "kanji": "読む",
          "kana": "よむ",
          "rubyHtml": "<ruby>読む<rt>よむ</rt></ruby>",
          "meaning": "读",
          "morae": [
            "よ",
            "む"
          ],
          "pitch": 1,
          "bridge": "读联想"
        }
      ],
      "lecture": {
        "coreIdea": "先画箭头：あげる从我方流出，くれる流向我方，もらう由我方得到；被动和使役再改变句子焦点。",
        "englishAnalog": "英语 “I give / I receive / someone gives me” 靠主语变化，日语用「あげる・もらう・くれる」明确恩惠方向。",
        "formula": "AはBにCをあげる；AはBに／からCをもらう；Bが私にCをくれる；被动五段あ段＋れる、一段られる；使役五段あ段＋せる、一段させる。",
        "contrasts": [
          {
            "form": "友達に本をあげる",
            "sense": "我方给出",
            "sample": "友達に本をあげます。"
          },
          {
            "form": "先生に本をもらう",
            "sense": "我方得到",
            "sample": "先生に本をもらいました。"
          },
          {
            "form": "先生が本をくれる",
            "sense": "别人给我方",
            "sample": "先生が本をくれました。"
          },
          {
            "form": "子どもに本を読ませる",
            "sense": "让孩子读",
            "sample": "子どもに本を読ませます。"
          }
        ],
        "examples": [
          {
            "jp": "友達に本をあげます。",
            "rubyHtml": "<ruby>友達<rt>ともだち</rt></ruby>に<ruby>本<rt>ほん</rt></ruby>をあげます。",
            "highlight": "あげます",
            "zh": "我给朋友书。"
          },
          {
            "jp": "先生に本をもらいました。",
            "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>本<rt>ほん</rt></ruby>をもらいました。",
            "highlight": "もらいました",
            "zh": "我从老师那里得到书。"
          },
          {
            "jp": "子どもに本を読ませます。",
            "rubyHtml": "<ruby>子<rt>こ</rt></ruby>どもに<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>ませます。",
            "highlight": "読ませます",
            "zh": "我让孩子读书。"
          }
        ],
        "tip": "「くれる」的接受者默认是我或我方，主语却是给予者。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "给予",
          "prompt": "“我给朋友书”。",
          "choices": [
            "友達に本をあげます。",
            "友達に本をもらいます。",
            "友達が本をくれます。",
            "友達を本にします。"
          ],
          "answer": "友達に本をあげます。",
          "note": "あげる表示从我方给出。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "友達に本をあげます。"
        },
        {
          "type": "cloze",
          "meta": "获得",
          "prompt": "补成“从老师那里得到书”。",
          "choices": [
            "本をもらいました",
            "本をあげました",
            "本をくれました",
            "本をさせました"
          ],
          "answer": "本をもらいました",
          "note": "もらう表示我方得到。",
          "sentenceBefore": "先生に",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>先生<rt>せんせい</rt></ruby>に",
          "rubyAfter": "。",
          "answerRuby": "<ruby>本<rt>ほん</rt></ruby>をもらいました",
          "translationHint": "从老师那里得到书。",
          "audio": "先生に本をもらいました。"
        },
        {
          "type": "choice",
          "meta": "恩惠",
          "prompt": "“老师给了我书”。",
          "choices": [
            "先生が本をくれました。",
            "先生に本をあげました。",
            "先生が本をもらいました。",
            "先生を本にしました。"
          ],
          "answer": "先生が本をくれました。",
          "note": "くれる表示别人给我方。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "先生が本をくれました。"
        },
        {
          "type": "choice",
          "meta": "使役",
          "prompt": "“让孩子读书”的使役形。",
          "choices": [
            "子どもに本を読ませます。",
            "子どもに本を読みます。",
            "子どもに本を読まれます。",
            "子どもに本を読めます。"
          ],
          "answer": "子どもに本を読ませます。",
          "note": "使役形表示让别人做。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "子どもに本を読ませます。"
        }
      ]
    },
    {
      "id": "gx-n4-1",
      "stage": "stage1",
      "level": "N4",
      "glyph": "よう",
      "title": "意志形与打算",
      "subtitle": "从“打算”到“决定”的时间轴",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "計画",
          "kana": "けいかく",
          "rubyHtml": "<ruby>計画<rt>けいかく</rt></ruby>",
          "meaning": "计划",
          "morae": [
            "け",
            "い",
            "か",
            "く"
          ],
          "pitch": 0,
          "bridge": "蓝图"
        },
        {
          "kanji": "留学",
          "kana": "りゅうがく",
          "rubyHtml": "<ruby>留学<rt>りゅうがく</rt></ruby>",
          "meaning": "留学",
          "morae": [
            "りゅ",
            "う",
            "が",
            "く"
          ],
          "pitch": 0,
          "bridge": "海外学习"
        },
        {
          "kanji": "貯金",
          "kana": "ちょきん",
          "rubyHtml": "<ruby>貯金<rt>ちょきん</rt></ruby>",
          "meaning": "存钱",
          "morae": [
            "ちょ",
            "き",
            "ん"
          ],
          "pitch": 0,
          "bridge": "积少成多"
        },
        {
          "kanji": "申し込む",
          "kana": "もうしこむ",
          "rubyHtml": "<ruby>申し込む<rt>もうしこむ</rt></ruby>",
          "meaning": "报名",
          "morae": [
            "も",
            "う",
            "し",
            "こ",
            "む"
          ],
          "pitch": 0,
          "bridge": "提交申请"
        },
        {
          "kanji": "決める",
          "kana": "きめる",
          "rubyHtml": "<ruby>決める<rt>きめる</rt></ruby>",
          "meaning": "决定",
          "morae": [
            "き",
            "め",
            "る"
          ],
          "pitch": 0,
          "bridge": "拍板"
        },
        {
          "kanji": "続ける",
          "kana": "つづける",
          "rubyHtml": "<ruby>続ける<rt>つづける</rt></ruby>",
          "meaning": "继续",
          "morae": [
            "つ",
            "づ",
            "け",
            "る"
          ],
          "pitch": 0,
          "bridge": "延续"
        }
      ],
      "lecture": {
        "coreIdea": "「ようと思う」是此刻形成的意志，「つもりだ」是已有打算，「ことにする」是自己拍板，「ことになる」是结果由安排或规则决定。",
        "englishAnalog": "be going to 对应「つもりだ」，decide to 对应「ことにする」，be decided/arranged 对应「ことになる」。",
        "formula": "意志形＋と思う；辞书形／ない形＋つもりだ；辞书形＋ことにする／ことになる。",
        "contrasts": [
          {
            "form": "留学しようと思う",
            "sense": "现在想做",
            "sample": "来年、留学しようと思います。"
          },
          {
            "form": "留学するつもりだ",
            "sense": "已有打算",
            "sample": "来年、留学するつもりです。"
          },
          {
            "form": "毎日貯金することにする",
            "sense": "自己决定",
            "sample": "毎日貯金することにします。"
          },
          {
            "form": "来月開始することになる",
            "sense": "安排确定",
            "sample": "来月開始することになりました。"
          }
        ],
        "examples": [
          {
            "jp": "来年、留学しようと思います。",
            "rubyHtml": "<ruby>来年<rt>らいねん</rt></ruby>、<ruby>留学<rt>りゅうがく</rt></ruby>しようと<ruby>思<rt>おも</rt></ruby>います。",
            "highlight": "しようと思います",
            "zh": "我打算明年留学。"
          },
          {
            "jp": "毎日貯金するつもりです。",
            "rubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>貯金<rt>ちょきん</rt></ruby>するつもりです。",
            "highlight": "するつもりです",
            "zh": "我计划每天存钱。"
          },
          {
            "jp": "来月から授業を続けることになりました。",
            "rubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>授業<rt>じゅぎょう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けることになりました。",
            "highlight": "ことになりました",
            "zh": "已经安排从下月继续上课。"
          }
        ],
        "tip": "自己下决心用「ことにする」；别人或制度定下来的结果用「ことになる」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "意志",
          "prompt": "“我想明年留学”选择自然表达。",
          "choices": [
            "来年留学しようと思います。",
            "来年留学することになりました。",
            "来年留学しないつもりです。",
            "来年留学したことにします。"
          ],
          "answer": "来年留学しようと思います。",
          "note": "意志形＋と思う表示当下意志。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "来年留学しようと思います。"
        },
        {
          "type": "cloze",
          "meta": "打算",
          "prompt": "补成“我计划不报名”。",
          "choices": [
            "ないつもりです",
            "ないことになりました",
            "ようと思います",
            "ることにします"
          ],
          "answer": "ないつもりです",
          "note": "否定打算用ない形＋つもりだ。",
          "sentenceBefore": "私は申し込ま",
          "sentenceAfter": "。",
          "rubyBefore": "私は申し込ま",
          "rubyAfter": "。",
          "answerRuby": "ないつもりです",
          "translationHint": "我计划不报名。",
          "audio": "私は申し込まないつもりです。"
        },
        {
          "type": "star_order",
          "meta": "决定",
          "prompt": "按正确语序排列四个词块（第 3 格为考场 ★ 位）",
          "prefix": "私は",
          "suffix": "。",
          "rubyPrefix": "私は",
          "rubySuffix": "。",
          "tokens": [
            "毎日",
            "貯金することに",
            "これから",
            "します"
          ],
          "answerOrder": [
            "これから",
            "毎日",
            "貯金することに",
            "します"
          ],
          "starIndex": 2,
          "audio": "私はこれから毎日貯金することにします。",
          "note": "我决定今后每天存钱。"
        },
        {
          "type": "dissect",
          "meta": "安排",
          "prompt": "判断句子中的决定来源。",
          "segments": [
            {
              "text": "会社の方針で",
              "ruby": "<ruby>会社<rt>かいしゃ</rt></ruby>の<ruby>方針<rt>ほうしん</rt></ruby>で",
              "role": "cause",
              "tag": "外部原因"
            },
            {
              "text": "来月から在宅勤務を",
              "ruby": "<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>在宅勤務<rt>ざいたくきんむ</rt></ruby>を",
              "role": "object",
              "tag": "安排对象"
            },
            {
              "text": "することになりました。",
              "ruby": "することになりました。",
              "role": "core",
              "tag": "既定结果"
            }
          ],
          "choices": [
            "因公司方针已安排",
            "本人刚想到",
            "打算拒绝在家工作",
            "正在申请"
          ],
          "answer": "因公司方针已安排",
          "note": "「ことになる」常表示外部安排。",
          "audio": "会社の方針で来月から在宅勤務をすることになりました。"
        }
      ],
      "number": "11"
    },
    {
      "id": "gx-n4-2",
      "stage": "stage1",
      "level": "N4",
      "glyph": "敬語",
      "title": "职场敬语三条捷径",
      "subtitle": "尊敬、谦让与特殊敬语一眼分清",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "社長",
          "kana": "しゃちょう",
          "rubyHtml": "<ruby>社長<rt>しゃちょう</rt></ruby>",
          "meaning": "社长",
          "morae": [
            "しゃ",
            "ちょ",
            "う"
          ],
          "pitch": 0,
          "bridge": "公司负责人"
        },
        {
          "kanji": "客",
          "kana": "きゃく",
          "rubyHtml": "<ruby>客<rt>きゃく</rt></ruby>",
          "meaning": "客人",
          "morae": [
            "きゃ",
            "く"
          ],
          "pitch": 0,
          "bridge": "来访者"
        },
        {
          "kanji": "説明する",
          "kana": "せつめいする",
          "rubyHtml": "<ruby>説明する<rt>せつめいする</rt></ruby>",
          "meaning": "说明",
          "morae": [
            "せ",
            "つ",
            "め",
            "い",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "讲解"
        },
        {
          "kanji": "案内する",
          "kana": "あんないする",
          "rubyHtml": "<ruby>案内する<rt>あんないする</rt></ruby>",
          "meaning": "带领介绍",
          "morae": [
            "あ",
            "ん",
            "な",
            "い",
            "す",
            "る"
          ],
          "pitch": 3,
          "bridge": "引路"
        },
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "用餐"
        },
        {
          "kanji": "聞く",
          "kana": "きく",
          "rubyHtml": "<ruby>聞く<rt>きく</rt></ruby>",
          "meaning": "询问/听",
          "morae": [
            "き",
            "く"
          ],
          "pitch": 0,
          "bridge": "倾听"
        }
      ],
      "lecture": {
        "coreIdea": "对上级或客人做动作，用尊敬语抬高对方；谈自己的动作，用谦让语压低自己；固定词必须整块记忆。",
        "englishAnalog": "honorific raise the listener, humble forms lower the speaker, similar to Japanese business English “Would you…” and “May I…”.",
        "formula": "尊敬：お＋动词ます词干＋になる；谦让：お＋动词ます词干＋する；特殊：いらっしゃる／召し上がる／伺う／拝見する。",
        "contrasts": [
          {
            "form": "社長がお見えになる",
            "sense": "尊敬对方",
            "sample": "社長がお見えになります。"
          },
          {
            "form": "私がご案内する",
            "sense": "谦让自己",
            "sample": "私がご案内します。"
          },
          {
            "form": "お客様が召し上がる",
            "sense": "特殊尊敬",
            "sample": "お客様は昼食を召し上がります。"
          },
          {
            "form": "私が伺う",
            "sense": "特殊谦让",
            "sample": "午後、私が伺います。"
          }
        ],
        "examples": [
          {
            "jp": "社長がお見えになります。",
            "rubyHtml": "<ruby>社長<rt>しゃちょう</rt></ruby>がお<ruby>見<rt>み</rt></ruby>えになります。",
            "highlight": "お見えになります",
            "zh": "社长要来了。"
          },
          {
            "jp": "私がご案内します。",
            "rubyHtml": "<ruby>私<rt>わたし</rt></ruby>がご<ruby>案内<rt>あんない</rt></ruby>します。",
            "highlight": "ご案内します",
            "zh": "我来为您带路。"
          },
          {
            "jp": "お客様は昼食を召し上がります。",
            "rubyHtml": "お<ruby>客様<rt>きゃくさま</rt></ruby>は<ruby>昼食<rt>ちゅうしょく</rt></ruby>を<ruby>召<rt>め</rt></ruby>し上がります。",
            "highlight": "召し上がります",
            "zh": "客人用午餐。"
          }
        ],
        "tip": "「お〜になる」不能用于自己的动作；自己“看”用「拝見する」，自己“去/问”用「伺う」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "尊敬",
          "prompt": "对社长说“请说明”应选哪句？",
          "choices": [
            "社長がお説明になります。",
            "社長をご説明します。",
            "私がお説明になります。",
            "社長が説明していただく。"
          ],
          "answer": "社長がお説明になります。",
          "note": "对方动作使用お〜になる。",
          "displayJp": "社長は説明なさいます。",
          "displayRuby": "社長は説明なさいます。",
          "audio": "社長は説明なさいます。"
        },
        {
          "type": "cloze",
          "meta": "谦让",
          "prompt": "补成“我来为您带路”。",
          "choices": [
            "案内します",
            "案内になります",
            "案内なさいます",
            "案内されます"
          ],
          "answer": "案内します",
          "note": "自己的动作使用お／ご〜する。",
          "sentenceBefore": "私がご",
          "sentenceAfter": "。",
          "rubyBefore": "私がご",
          "rubyAfter": "。",
          "answerRuby": "案内します",
          "translationHint": "我来为您带路。",
          "audio": "私がご案内します。"
        },
        {
          "type": "choice",
          "meta": "特殊尊敬",
          "prompt": "“客人吃午餐”中的特殊敬语。",
          "choices": [
            "お客様は昼食を召し上がります。",
            "お客様は昼食をいただきます。",
            "お客様は昼食を伺います。",
            "お客様は昼食を拝見します。"
          ],
          "answer": "お客様は昼食を召し上がります。",
          "note": "召し上がる是吃的尊敬语。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "お客様は昼食を召し上がります。"
        },
        {
          "type": "dissect",
          "meta": "特殊谦让",
          "prompt": "找出说话人自谦的动作。",
          "segments": [
            {
              "text": "午後、私が",
              "ruby": "<ruby>午後<rt>ごご</rt></ruby>、<ruby>私<rt>わたし</rt></ruby>が",
              "role": "subject",
              "tag": "说话人"
            },
            {
              "text": "先生のところへ",
              "ruby": "<ruby>先生<rt>せんせい</rt></ruby>のところへ",
              "role": "object",
              "tag": "方向"
            },
            {
              "text": "伺います。",
              "ruby": "<ruby>伺<rt>うかが</rt></ruby>います。",
              "role": "core",
              "tag": "特殊谦让"
            }
          ],
          "choices": [
            "说话人去拜访",
            "老师正在吃饭",
            "说话人查看文件",
            "客人被带路"
          ],
          "answer": "说话人去拜访",
          "note": "伺う可表示拜访或询问的谦让语。",
          "audio": "午後、私が先生のところへ伺います。"
        }
      ],
      "number": "12"
    },
    {
      "id": "g-09",
      "number": "13",
      "stage": "stage1",
      "level": "N3",
      "glyph": "口语缩约",
      "title": "会话缩约与简体",
      "subtitle": "「ちゃう」「てる」「なきゃ」是高频口语压缩，先还原再判断语气。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "食べる",
          "kana": "たべる",
          "rubyHtml": "<ruby>食べる<rt>たべる</rt></ruby>",
          "meaning": "吃",
          "morae": [
            "た",
            "べ",
            "る"
          ],
          "pitch": 2,
          "bridge": "吃联想"
        },
        {
          "kanji": "忘れる",
          "kana": "わすれる",
          "rubyHtml": "<ruby>忘れる<rt>わすれる</rt></ruby>",
          "meaning": "忘记",
          "morae": [
            "わ",
            "す",
            "れ",
            "る"
          ],
          "pitch": 0,
          "bridge": "忘记联想"
        },
        {
          "kanji": "見る",
          "kana": "みる",
          "rubyHtml": "<ruby>見る<rt>みる</rt></ruby>",
          "meaning": "看",
          "morae": [
            "み",
            "る"
          ],
          "pitch": 1,
          "bridge": "看联想"
        },
        {
          "kanji": "勉強する",
          "kana": "べんきょうする",
          "rubyHtml": "<ruby>勉強する<rt>べんきょうする</rt></ruby>",
          "meaning": "学习",
          "morae": [
            "べ",
            "ん",
            "き",
            "ょ",
            "う",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "学习联想"
        },
        {
          "kanji": "急ぐ",
          "kana": "いそぐ",
          "rubyHtml": "<ruby>急ぐ<rt>いそぐ</rt></ruby>",
          "meaning": "赶快",
          "morae": [
            "い",
            "そ",
            "ぐ"
          ],
          "pitch": 1,
          "bridge": "赶快联想"
        },
        {
          "kanji": "宿題",
          "kana": "しゅくだい",
          "rubyHtml": "<ruby>宿題<rt>しゅくだい</rt></ruby>",
          "meaning": "作业",
          "morae": [
            "し",
            "ゅ",
            "く",
            "だ",
            "い"
          ],
          "pitch": 0,
          "bridge": "作业联想"
        }
      ],
      "lecture": {
        "coreIdea": "口语不是换了语法，而是把长形式压扁：てしまう→ちゃう，ている→てる，なければならない→なきゃ。",
        "englishAnalog": "英语口语 “gonna / gotta / watching” 会缩短，日语「ちゃった」「てる」「なきゃ」同样依赖上下文还原。",
        "formula": "てしまう→ちゃう／じゃう；ている→てる；なければならない→なきゃ。过去完成常为ちゃった／じゃった。",
        "contrasts": [
          {
            "form": "忘れちゃった",
            "sense": "忘れてしまった的遗憾",
            "sample": "宿題、忘れちゃった。"
          },
          {
            "form": "見てる",
            "sense": "見ている的进行",
            "sample": "今テレビ見てる。"
          },
          {
            "form": "勉強しなきゃ",
            "sense": "必须学习",
            "sample": "勉強しなきゃ。"
          }
        ],
        "examples": [
          {
            "jp": "宿題、忘れちゃった。",
            "rubyHtml": "<ruby>宿題<rt>しゅくだい</rt></ruby>、<ruby>忘<rt>わす</rt></ruby>れちゃった。",
            "highlight": "ちゃった",
            "zh": "作业忘了。"
          },
          {
            "jp": "今テレビ見てる。",
            "rubyHtml": "<ruby>今<rt>いま</rt></ruby>テレビ<ruby>見<rt>み</rt></ruby>てる。",
            "highlight": "見てる",
            "zh": "现在在看电视。"
          },
          {
            "jp": "勉強しなきゃ。",
            "rubyHtml": "<ruby>勉強<rt>べんきょう</rt></ruby>しなきゃ。",
            "highlight": "しなきゃ",
            "zh": "得学习。"
          }
        ],
        "tip": "「ちゃう」前接て形，「じゃう」前接で形，如「飲んじゃった」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "还原",
          "prompt": "「忘れちゃった」还原为哪句。",
          "choices": [
            "忘れてしまった",
            "忘れている",
            "忘れなければ",
            "忘れたら"
          ],
          "answer": "忘れてしまった",
          "note": "ちゃう是てしまう的缩约。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "忘れてしまった"
        },
        {
          "type": "cloze",
          "meta": "进行",
          "prompt": "补成“现在在看电视”。",
          "choices": [
            "見てる",
            "見ちゃう",
            "見なきゃ",
            "見たる"
          ],
          "answer": "見てる",
          "note": "てる是ている。",
          "sentenceBefore": "今テレビ",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>今<rt>いま</rt></ruby>テレビ",
          "rubyAfter": "。",
          "answerRuby": "<ruby>見<rt>み</rt></ruby>てる",
          "translationHint": "现在在看电视。",
          "audio": "今テレビ見てる。"
        },
        {
          "type": "choice",
          "meta": "义务",
          "prompt": "「勉強しなきゃ」对应哪句。",
          "choices": [
            "勉強しなければならない",
            "勉強してしまった",
            "勉強している",
            "勉強してみる"
          ],
          "answer": "勉強しなければならない",
          "note": "なきゃ省略义务表达。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "勉強しなければならない"
        },
        {
          "type": "choice",
          "meta": "会话",
          "prompt": "朋友之间“作业忘了”。",
          "choices": [
            "宿題、忘れちゃった。",
            "宿題を忘れてしまいました。",
            "宿題を忘れませんでした。",
            "宿題を忘れたのでございます。"
          ],
          "answer": "宿題、忘れちゃった。",
          "note": "简体缩约适合亲密会话。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "宿題、忘れちゃった。"
        }
      ]
    },
    {
      "id": "g-10",
      "number": "14",
      "stage": "stage1",
      "level": "N3",
      "glyph": "そうだ・ようだ・らしい",
      "title": "样态、传闻与推量",
      "subtitle": "「そうだ」看眼前迹象，「ようだ」凭证据推断，「らしい」多为传闻。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "雨",
          "kana": "あめ",
          "rubyHtml": "<ruby>雨<rt>あめ</rt></ruby>",
          "meaning": "雨",
          "morae": [
            "あ",
            "め"
          ],
          "pitch": 1,
          "bridge": "雨联想"
        },
        {
          "kanji": "降る",
          "kana": "ふる",
          "rubyHtml": "<ruby>降る<rt>ふる</rt></ruby>",
          "meaning": "下",
          "morae": [
            "ふ",
            "る"
          ],
          "pitch": 1,
          "bridge": "下联想"
        },
        {
          "kanji": "元気",
          "kana": "げんき",
          "rubyHtml": "<ruby>元気<rt>げんき</rt></ruby>",
          "meaning": "精神好",
          "morae": [
            "げ",
            "ん",
            "き"
          ],
          "pitch": 1,
          "bridge": "精神好联想"
        },
        {
          "kanji": "話",
          "kana": "はなし",
          "rubyHtml": "<ruby>話<rt>はなし</rt></ruby>",
          "meaning": "话",
          "morae": [
            "は",
            "な",
            "し"
          ],
          "pitch": 0,
          "bridge": "话联想"
        },
        {
          "kanji": "学生",
          "kana": "がくせい",
          "rubyHtml": "<ruby>学生<rt>がくせい</rt></ruby>",
          "meaning": "学生",
          "morae": [
            "が",
            "く",
            "せ",
            "い"
          ],
          "pitch": 0,
          "bridge": "学生联想"
        },
        {
          "kanji": "明日",
          "kana": "あした",
          "rubyHtml": "<ruby>明日<rt>あした</rt></ruby>",
          "meaning": "明天",
          "morae": [
            "あ",
            "し",
            "た"
          ],
          "pitch": 2,
          "bridge": "明天联想"
        }
      ],
      "lecture": {
        "coreIdea": "三种“好像”来源不同：「そう」是眼前看起来，「よう」是证据推断，「らしい」是听来消息或典型特征。",
        "englishAnalog": "英语 “It looks like rain / It seems that / I hear that” 分别对应「雨が降りそう」「雨のようだ」「雨らしい」。",
        "formula": "动词ます形去ます＋そうだ；い形容词去い＋そうだ；普通形＋ようだ／らしい；名词・な形容词＋だそうだ表示传闻。",
        "contrasts": [
          {
            "form": "雨が降りそうだ",
            "sense": "眼前迹象",
            "sample": "雨が降りそうです。"
          },
          {
            "form": "雨のようだ",
            "sense": "证据推断",
            "sample": "雨のようです。"
          },
          {
            "form": "雨らしい",
            "sense": "传闻或典型",
            "sample": "明日は雨らしいです。"
          },
          {
            "form": "元気だそうだ",
            "sense": "听说很精神",
            "sample": "先生は元気だそうです。"
          }
        ],
        "examples": [
          {
            "jp": "雨が降りそうです。",
            "rubyHtml": "<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りそうです。",
            "highlight": "そうです",
            "zh": "看起来要下雨。"
          },
          {
            "jp": "彼は元気なようです。",
            "rubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>元気<rt>げんき</rt></ruby>なようです。",
            "highlight": "なようです",
            "zh": "他好像精神不错。"
          },
          {
            "jp": "明日は雨らしいです。",
            "rubyHtml": "<ruby>明日<rt>あした</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>らしいです。",
            "highlight": "らしいです",
            "zh": "听说明天要下雨。"
          }
        ],
        "tip": "名词传闻要说「学生だそうだ」，样态不能直接接名词。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "样态",
          "prompt": "“看起来要下雨”。",
          "choices": [
            "雨が降りそうです。",
            "雨が降るようです。",
            "雨が降るらしいです。",
            "雨が降ったそうです。"
          ],
          "answer": "雨が降りそうです。",
          "note": "眼前迹象用「そう」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "雨が降りそうです。"
        },
        {
          "type": "cloze",
          "meta": "推量",
          "prompt": "补成“他好像精神不错”。",
          "choices": [
            "元気なようです",
            "元気ようです",
            "元気のようです",
            "元気だようです"
          ],
          "answer": "元気なようです",
          "note": "な形容词接よう要用「な」。",
          "sentenceBefore": "彼は",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>彼<rt>かれ</rt></ruby>は",
          "rubyAfter": "。",
          "answerRuby": "<ruby>元気<rt>げんき</rt></ruby>なようです",
          "translationHint": "他好像精神不错。",
          "audio": "彼は元気なようです。"
        },
        {
          "type": "choice",
          "meta": "传闻",
          "prompt": "“听说明天要下雨”。",
          "choices": [
            "明日は雨らしいです。",
            "明日は雨そうです。",
            "明日は雨なようです。",
            "明日は雨てです。"
          ],
          "answer": "明日は雨らしいです。",
          "note": "传闻或典型判断用「らしい」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "明日は雨らしいです。"
        },
        {
          "type": "choice",
          "meta": "传闻接续",
          "prompt": "“听说老师很精神”。",
          "choices": [
            "先生は元気だそうです。",
            "先生は元気そうです。",
            "先生は元気なそうです。",
            "先生は元気にそうです。"
          ],
          "answer": "先生は元気だそうです。",
          "note": "名词/な形容词传闻保留「だ」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "先生は元気だそうです。"
        }
      ]
    },
    {
      "id": "g-11",
      "number": "15",
      "stage": "stage1",
      "level": "N3",
      "glyph": "のに・ので・から",
      "title": "原因、逆接与语气",
      "subtitle": "「から」直接给理由，「ので」客观柔和，「のに」承接预期落差。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "雨",
          "kana": "あめ",
          "rubyHtml": "<ruby>雨<rt>あめ</rt></ruby>",
          "meaning": "雨",
          "morae": [
            "あ",
            "め"
          ],
          "pitch": 1,
          "bridge": "雨联想"
        },
        {
          "kanji": "行く",
          "kana": "いく",
          "rubyHtml": "<ruby>行く<rt>いく</rt></ruby>",
          "meaning": "去",
          "morae": [
            "い",
            "く"
          ],
          "pitch": 1,
          "bridge": "去联想"
        },
        {
          "kanji": "忙しい",
          "kana": "いそがしい",
          "rubyHtml": "<ruby>忙しい<rt>いそがしい</rt></ruby>",
          "meaning": "忙",
          "morae": [
            "い",
            "そ",
            "が",
            "し",
            "い"
          ],
          "pitch": 3,
          "bridge": "忙联想"
        },
        {
          "kanji": "時間",
          "kana": "じかん",
          "rubyHtml": "<ruby>時間<rt>じかん</rt></ruby>",
          "meaning": "时间",
          "morae": [
            "じ",
            "か",
            "ん"
          ],
          "pitch": 1,
          "bridge": "时间联想"
        },
        {
          "kanji": "勉強する",
          "kana": "べんきょうする",
          "rubyHtml": "<ruby>勉強する<rt>べんきょうする</rt></ruby>",
          "meaning": "学习",
          "morae": [
            "べ",
            "ん",
            "き",
            "ょ",
            "う",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "学习联想"
        },
        {
          "kanji": "試験",
          "kana": "しけん",
          "rubyHtml": "<ruby>試験<rt>しけん</rt></ruby>",
          "meaning": "考试",
          "morae": [
            "し",
            "け",
            "ん"
          ],
          "pitch": 1,
          "bridge": "考试联想"
        }
      ],
      "lecture": {
        "coreIdea": "理由表达有温度差：「から」像“我这么判断”，“ので”像“情况导致如此”，“のに”先承认前项却撞上相反结果。",
        "englishAnalog": "英语 because / since / although 分别接近「から／ので／のに」，「ので」更客观礼貌。",
        "formula": "普通形＋から／ので／のに；名词・な形容词＋な＋ので／のに。",
        "contrasts": [
          {
            "form": "雨だから行かない",
            "sense": "主观直接理由",
            "sample": "雨だから、行きません。"
          },
          {
            "form": "雨なので行かない",
            "sense": "客观说明理由",
            "sample": "雨なので、行きません。"
          },
          {
            "form": "勉強したのに落ちた",
            "sense": "与预期相反",
            "sample": "勉強したのに、落ちました。"
          }
        ],
        "examples": [
          {
            "jp": "雨だから、行きません。",
            "rubyHtml": "<ruby>雨<rt>あめ</rt></ruby>だから、<ruby>行<rt>い</rt></ruby>きません。",
            "highlight": "だから",
            "zh": "因为下雨，所以不去。"
          },
          {
            "jp": "時間がないので、急ぎます。",
            "rubyHtml": "<ruby>時間<rt>じかん</rt></ruby>がないので、<ruby>急<rt>いそ</rt></ruby>ぎます。",
            "highlight": "ないので",
            "zh": "因为没时间，所以赶快。"
          },
          {
            "jp": "勉強したのに、試験に落ちました。",
            "rubyHtml": "<ruby>勉強<rt>べんきょう</rt></ruby>したのに、<ruby>試験<rt>しけん</rt></ruby>に<ruby>落<rt>お</rt></ruby>ちました。",
            "highlight": "たのに",
            "zh": "明明学习了，却考试落榜。"
          }
        ],
        "tip": "名词和な形容词接「ので」要加「な」，如「静かなので」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "主观理由",
          "prompt": "“因为下雨，所以不去”。",
          "choices": [
            "雨だから、行きません。",
            "雨なので、行きません。",
            "雨なのに、行きません。",
            "雨ならば、行きました。"
          ],
          "answer": "雨だから、行きません。",
          "note": "「から」语气直接。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "雨だから、行きません。"
        },
        {
          "type": "cloze",
          "meta": "客观理由",
          "prompt": "补成“因为没时间，所以赶快”。",
          "choices": [
            "ないので",
            "なのに",
            "ないからで",
            "ないなら"
          ],
          "answer": "ないので",
          "note": "「ので」前可接ない形。",
          "sentenceBefore": "時間が",
          "sentenceAfter": "、急ぎます。",
          "rubyBefore": "<ruby>時間<rt>じかん</rt></ruby>が",
          "rubyAfter": "、<ruby>急<rt>いそ</rt></ruby>ぎます。",
          "answerRuby": "ないので",
          "translationHint": "因为没时间，所以赶快。",
          "audio": "時間がないので、急ぎます。"
        },
        {
          "type": "choice",
          "meta": "逆接",
          "prompt": "“明明学习了，却落榜”。",
          "choices": [
            "勉強したのに、試験に落ちました。",
            "勉強したので、試験に落ちました。",
            "勉強したから、試験に落ちました。",
            "勉強したなら、試験に落ちました。"
          ],
          "answer": "勉強したのに、試験に落ちました。",
          "note": "预期落差用「のに」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "勉強したのに、試験に落ちました。"
        },
        {
          "type": "choice",
          "meta": "接续",
          "prompt": "な形容词接「ので」。",
          "choices": [
            "静かなので",
            "静かので",
            "静かだので",
            "静かのので"
          ],
          "answer": "静かなので",
          "note": "词干＋な＋ので。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "静かなので"
        }
      ]
    },
    {
      "id": "g-12",
      "number": "16",
      "stage": "stage1",
      "level": "N3",
      "glyph": "可能・受身・使役受身",
      "title": "能力与被动视角",
      "subtitle": "可能说能不能，被动说受影响，使役被动说被迫做。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "読む",
          "kana": "よむ",
          "rubyHtml": "<ruby>読む<rt>よむ</rt></ruby>",
          "meaning": "读",
          "morae": [
            "よ",
            "む"
          ],
          "pitch": 1,
          "bridge": "读联想"
        },
        {
          "kanji": "漢字",
          "kana": "かんじ",
          "rubyHtml": "<ruby>漢字<rt>かんじ</rt></ruby>",
          "meaning": "汉字",
          "morae": [
            "か",
            "ん",
            "じ"
          ],
          "pitch": 1,
          "bridge": "汉字联想"
        },
        {
          "kanji": "褒める",
          "kana": "ほめる",
          "rubyHtml": "<ruby>褒める<rt>ほめる</rt></ruby>",
          "meaning": "表扬",
          "morae": [
            "ほ",
            "め",
            "る"
          ],
          "pitch": 2,
          "bridge": "表扬联想"
        },
        {
          "kanji": "先生",
          "kana": "せんせい",
          "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>",
          "meaning": "老师",
          "morae": [
            "せ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 3,
          "bridge": "老师联想"
        },
        {
          "kanji": "練習する",
          "kana": "れんしゅうする",
          "rubyHtml": "<ruby>練習する<rt>れんしゅうする</rt></ruby>",
          "meaning": "练习",
          "morae": [
            "れ",
            "ん",
            "し",
            "ゅ",
            "う",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "练习联想"
        },
        {
          "kanji": "発表",
          "kana": "はっぴょう",
          "rubyHtml": "<ruby>発表<rt>はっぴょう</rt></ruby>",
          "meaning": "发表",
          "morae": [
            "は",
            "っ",
            "ぴ",
            "ょ",
            "う"
          ],
          "pitch": 0,
          "bridge": "发表联想"
        }
      ],
      "lecture": {
        "coreIdea": "三个形态都改变焦点：可能把能力放在主语，被动把受影响者放在主语，使役被动突出“不得不接受安排”。",
        "englishAnalog": "英语 can / be praised / be made to present 对应「読める／褒められる／発表させられる」。",
        "formula": "可能：五段え段＋る，一段られる，する→できる，来る→来られる；被动：五段あ段＋れる，一段られる；使役被动：使役形＋られる。",
        "contrasts": [
          {
            "form": "漢字が読める",
            "sense": "有能力读",
            "sample": "漢字が読めます。"
          },
          {
            "form": "先生に褒められる",
            "sense": "受到表扬",
            "sample": "先生に褒められました。"
          },
          {
            "form": "発表させられる",
            "sense": "被迫发表",
            "sample": "発表させられました。"
          }
        ],
        "examples": [
          {
            "jp": "漢字が読めます。",
            "rubyHtml": "<ruby>漢字<rt>かんじ</rt></ruby>が<ruby>読<rt>よ</rt></ruby>めます。",
            "highlight": "読めます",
            "zh": "会读汉字。"
          },
          {
            "jp": "先生に褒められました。",
            "rubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>褒<rt>ほ</rt></ruby>められました。",
            "highlight": "褒められました",
            "zh": "被老师表扬了。"
          },
          {
            "jp": "皆の前で発表させられました。",
            "rubyHtml": "<ruby>皆<rt>みな</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>で<ruby>発表<rt>はっぴょう</rt></ruby>させられました。",
            "highlight": "させられました",
            "zh": "被迫在大家面前发表。"
          }
        ],
        "tip": "可能形的对象常改用「が」：「日本語が話せます」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "能力",
          "prompt": "“会读汉字”。",
          "choices": [
            "漢字が読めます。",
            "漢字を読まれます。",
            "漢字に読ませます。",
            "漢字が読みます。"
          ],
          "answer": "漢字が読めます。",
          "note": "可能形表示能力。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "漢字が読めます。"
        },
        {
          "type": "cloze",
          "meta": "被动",
          "prompt": "补成“被老师表扬了”。",
          "choices": [
            "褒められました",
            "褒めさせました",
            "褒めました",
            "褒めできました"
          ],
          "answer": "褒められました",
          "note": "一段动词褒める的被动是褒められる。",
          "sentenceBefore": "先生に",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>先生<rt>せんせい</rt></ruby>に",
          "rubyAfter": "。",
          "answerRuby": "<ruby>褒<rt>ほ</rt></ruby>められました",
          "translationHint": "被老师表扬了。",
          "audio": "先生に褒められました。"
        },
        {
          "type": "choice",
          "meta": "使役被动",
          "prompt": "“被迫发表”。",
          "choices": [
            "発表させられました。",
            "発表させました。",
            "発表されました。",
            "発表できました。"
          ],
          "answer": "発表させられました。",
          "note": "使役被动表达被迫。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "発表させられました。"
        },
        {
          "type": "choice",
          "meta": "可能助词",
          "prompt": "“会说日语”。",
          "choices": [
            "日本語が話せます。",
            "日本語を話されます。",
            "日本語に話せます。",
            "日本語は話させます。"
          ],
          "answer": "日本語が話せます。",
          "note": "可能对象常用「が」。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "日本語が話せます。"
        }
      ]
    },
    {
      "id": "gx-n3-1",
      "stage": "stage1",
      "level": "N3",
      "glyph": "ために",
      "title": "目的、变化与习惯",
      "subtitle": "ために、ように与四种“变得”",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "健康",
          "kana": "けんこう",
          "rubyHtml": "<ruby>健康<rt>けんこう</rt></ruby>",
          "meaning": "健康",
          "morae": [
            "け",
            "ん",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "身心状态"
        },
        {
          "kanji": "運動",
          "kana": "うんどう",
          "rubyHtml": "<ruby>運動<rt>うんどう</rt></ruby>",
          "meaning": "运动",
          "morae": [
            "う",
            "ん",
            "ど",
            "う"
          ],
          "pitch": 0,
          "bridge": "活动身体"
        },
        {
          "kanji": "忘れる",
          "kana": "わすれる",
          "rubyHtml": "<ruby>忘れる<rt>わすれる</rt></ruby>",
          "meaning": "忘记",
          "morae": [
            "わ",
            "す",
            "れ",
            "る"
          ],
          "pitch": 0,
          "bridge": "记忆脱落"
        },
        {
          "kanji": "話せる",
          "kana": "はなせる",
          "rubyHtml": "<ruby>話せる<rt>はなせる</rt></ruby>",
          "meaning": "能说",
          "morae": [
            "は",
            "な",
            "せ",
            "る"
          ],
          "pitch": 0,
          "bridge": "具备能力"
        },
        {
          "kanji": "習慣",
          "kana": "しゅうかん",
          "rubyHtml": "<ruby>習慣<rt>しゅうかん</rt></ruby>",
          "meaning": "习惯",
          "morae": [
            "しゅ",
            "う",
            "か",
            "ん"
          ],
          "pitch": 0,
          "bridge": "反复形成"
        },
        {
          "kanji": "毎朝",
          "kana": "まいあさ",
          "rubyHtml": "<ruby>毎朝<rt>まいあさ</rt></ruby>",
          "meaning": "每天早晨",
          "morae": [
            "ま",
            "い",
            "あ",
            "さ"
          ],
          "pitch": 0,
          "bridge": "清晨固定"
        }
      ],
      "lecture": {
        "coreIdea": "「ために」指向主动目标；「ように」让能力或状态朝目标变化；「ようになる」描述变化结果；「ようにする」表示刻意养成。",
        "englishAnalog": "in order to 对应「ために」，so that 对应「ように」，come to be able to 对应「ようになる」，make sure to 对应「ようにする」。",
        "formula": "名词の／动词辞书形＋ために；动词可能形／ない形＋ように；动词＋ようになる／ようにする。",
        "contrasts": [
          {
            "form": "健康のために運動する",
            "sense": "主动目的",
            "sample": "健康のために運動します。"
          },
          {
            "form": "忘れないようにメモする",
            "sense": "为避免状态",
            "sample": "忘れないようにメモします。"
          },
          {
            "form": "日本語が話せるようになる",
            "sense": "能力变化",
            "sample": "日本語が話せるようになりました。"
          },
          {
            "form": "毎朝運動するようにする",
            "sense": "刻意坚持",
            "sample": "毎朝運動するようにします。"
          }
        ],
        "examples": [
          {
            "jp": "健康のために毎朝運動します。",
            "rubyHtml": "<ruby>健康<rt>けんこう</rt></ruby>のために<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>します。",
            "highlight": "のために",
            "zh": "为了健康每天早晨运动。"
          },
          {
            "jp": "忘れないようにメモします。",
            "rubyHtml": "<ruby>忘<rt>わす</rt></ruby>れないようにメモします。",
            "highlight": "ないように",
            "zh": "为了不忘记而做笔记。"
          },
          {
            "jp": "日本語が話せるようになりました。",
            "rubyHtml": "<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>話<rt>はな</rt></ruby>せるようになりました。",
            "highlight": "話せるようになりました",
            "zh": "已经变得会说日语了。"
          }
        ],
        "tip": "前项是有意志的行动用「ために」；前项是能力、状态或避免结果时用「ように」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "目的",
          "prompt": "“为了健康运动”应选哪句？",
          "choices": [
            "健康のために運動します。",
            "健康のように運動します。",
            "健康になるように運動するためです。",
            "健康をために運動します。"
          ],
          "answer": "健康のために運動します。",
          "note": "名词＋のために表示目的。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "健康のために運動します。"
        },
        {
          "type": "cloze",
          "meta": "避免",
          "prompt": "补成“为了不忘记而做笔记”。",
          "choices": [
            "忘れないようにメモします",
            "忘れないためにメモします",
            "忘れるようになりました",
            "忘れたためにメモします"
          ],
          "answer": "忘れないようにメモします",
          "note": "否定状态＋ように。",
          "sentenceBefore": "私は",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>私<rt>わたし</rt></ruby>は",
          "rubyAfter": "。",
          "answerRuby": "忘れないようにメモします",
          "translationHint": "为了不忘记而做笔记。",
          "audio": "私は忘れないようにメモします。"
        },
        {
          "type": "star_order",
          "meta": "变化",
          "prompt": "按正确语序排列四个词块（第 3 格为考场 ★ 位）",
          "prefix": "日本語が",
          "suffix": "。",
          "rubyPrefix": "日本語が",
          "rubySuffix": "。",
          "tokens": [
            "話せる",
            "ように",
            "なりました",
            "毎日"
          ],
          "answerOrder": [
            "毎日",
            "話せる",
            "ように",
            "なりました"
          ],
          "starIndex": 2,
          "audio": "日本語が毎日話せるようになりました。",
          "note": "每天练习后变得会说日语。"
        },
        {
          "type": "dissect",
          "meta": "习惯",
          "prompt": "判断“ようにする”的主语意志。",
          "segments": [
            {
              "text": "私は",
              "ruby": "<ruby>私<rt>わたし</rt></ruby>は",
              "role": "subject",
              "tag": "行动者"
            },
            {
              "text": "毎朝運動する",
              "ruby": "<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>運動<rt>うんどう</rt></ruby>する",
              "role": "object",
              "tag": "目标习惯"
            },
            {
              "text": "ようにしています。",
              "ruby": "ようにしています。",
              "role": "core",
              "tag": "刻意坚持"
            }
          ],
          "choices": [
            "我刻意坚持每天运动",
            "我已经自然会运动",
            "别人要求我运动",
            "我为了健康运动一次"
          ],
          "answer": "我刻意坚持每天运动",
          "note": "ようにする表示有意识地保持。",
          "audio": "私は毎朝運動するようにしています。"
        }
      ],
      "number": "17"
    },
    {
      "id": "gx-n3-2",
      "stage": "stage1",
      "level": "N3",
      "glyph": "ばかり",
      "title": "限定、程度与时间点",
      "subtitle": "ばかり、ところ、たびに、うちに的时间轴",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "到着",
          "kana": "とうちゃく",
          "rubyHtml": "<ruby>到着<rt>とうちゃく</rt></ruby>",
          "meaning": "到达",
          "morae": [
            "と",
            "う",
            "ちゃ",
            "く"
          ],
          "pitch": 0,
          "bridge": "抵达"
        },
        {
          "kanji": "出発",
          "kana": "しゅっぱつ",
          "rubyHtml": "<ruby>出発<rt>しゅっぱつ</rt></ruby>",
          "meaning": "出发",
          "morae": [
            "しゅ",
            "っ",
            "ぱ",
            "つ"
          ],
          "pitch": 0,
          "bridge": "启程"
        },
        {
          "kanji": "始める",
          "kana": "はじめる",
          "rubyHtml": "<ruby>始める<rt>はじめる</rt></ruby>",
          "meaning": "开始",
          "morae": [
            "は",
            "じ",
            "め",
            "る"
          ],
          "pitch": 2,
          "bridge": "启动"
        },
        {
          "kanji": "忘れる",
          "kana": "わすれる",
          "rubyHtml": "<ruby>忘れる<rt>わすれる</rt></ruby>",
          "meaning": "忘记",
          "morae": [
            "わ",
            "す",
            "れ",
            "る"
          ],
          "pitch": 0,
          "bridge": "记忆脱落"
        },
        {
          "kanji": "若い",
          "kana": "わかい",
          "rubyHtml": "<ruby>若い<rt>わかい</rt></ruby>",
          "meaning": "年轻",
          "morae": [
            "わ",
            "か",
            "い"
          ],
          "pitch": 2,
          "bridge": "年少"
        },
        {
          "kanji": "機会",
          "kana": "きかい",
          "rubyHtml": "<ruby>機会<rt>きかい</rt></ruby>",
          "meaning": "机会",
          "morae": [
            "き",
            "か",
            "い"
          ],
          "pitch": 2,
          "bridge": "时机"
        }
      ],
      "lecture": {
        "coreIdea": "「ばかり」可表示刚刚或几乎全是；「ところだ」把镜头定在将要、正在、刚刚；「たびに」每次都；「うちに」趁状态未变。",
        "englishAnalog": "just did / be about to / every time / while still 对应「たばかり・ところだ・たびに・うちに」。",
        "formula": "动词た形＋ばかり；辞书形＋ところだ／ているところだ／たところだ；辞书形／名词の＋たびに；动词辞书形／ない形／い形＋うちに。",
        "contrasts": [
          {
            "form": "到着したばかり",
            "sense": "刚刚到达",
            "sample": "今、到着したばかりです。"
          },
          {
            "form": "出発するところ",
            "sense": "正要出发",
            "sample": "これから出発するところです。"
          },
          {
            "form": "機会のたびに",
            "sense": "每逢机会",
            "sample": "機会のたびに練習します。"
          },
          {
            "form": "若いうちに",
            "sense": "趁年轻",
            "sample": "若いうちに旅行したいです。"
          }
        ],
        "examples": [
          {
            "jp": "今、到着したばかりです。",
            "rubyHtml": "<ruby>今<rt>いま</rt></ruby>、<ruby>到着<rt>とうちゃく</rt></ruby>したばかりです。",
            "highlight": "したばかりです",
            "zh": "现在刚刚到。"
          },
          {
            "jp": "これから出発するところです。",
            "rubyHtml": "これから<ruby>出発<rt>しゅっぱつ</rt></ruby>するところです。",
            "highlight": "するところです",
            "zh": "现在正要出发。"
          },
          {
            "jp": "若いうちに旅行したいです。",
            "rubyHtml": "<ruby>若<rt>わか</rt></ruby>いうちに<ruby>旅行<rt>りょこう</rt></ruby>したいです。",
            "highlight": "うちに",
            "zh": "想趁年轻去旅行。"
          }
        ],
        "tip": "「たばかり」强调说话人感觉“刚刚”；客观时间很久也可能仍用它，关键是主观时间感。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "时间点",
          "prompt": "“正要出发”选择哪句？",
          "choices": [
            "出発するところです。",
            "出発したばかりです。",
            "出発しているところでした。",
            "出発するたびです。"
          ],
          "answer": "出発するところです。",
          "note": "辞书形＋ところだ表示即将发生。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "出発するところです。"
        },
        {
          "type": "cloze",
          "meta": "刚刚",
          "prompt": "补成“我刚刚到达”。",
          "choices": [
            "到着したばかりです",
            "到着するところです",
            "到着するたびです",
            "到着しないうちです"
          ],
          "answer": "到着したばかりです",
          "note": "た形＋ばかり表示刚做完。",
          "sentenceBefore": "私は",
          "sentenceAfter": "。",
          "rubyBefore": "私は",
          "rubyAfter": "。",
          "answerRuby": "到着したばかりです",
          "translationHint": "我刚刚到达。",
          "audio": "私は到着したばかりです。"
        },
        {
          "type": "star_order",
          "meta": "每次",
          "prompt": "按正确语序排列四个词块（第 1 格为考场 ★ 位）",
          "prefix": "私は",
          "suffix": "。",
          "rubyPrefix": "私は",
          "rubySuffix": "。",
          "tokens": [
            "新しいことを",
            "会う",
            "練習します",
            "たびに"
          ],
          "answerOrder": [
            "会う",
            "たびに",
            "新しいことを",
            "練習します"
          ],
          "starIndex": 0,
          "audio": "私は会うたびに新しいことを練習します。",
          "note": "每次见面都练习新内容。"
        },
        {
          "type": "dissect",
          "meta": "趁机",
          "prompt": "找出“趁年轻旅行”的条件。",
          "segments": [
            {
              "text": "若いうちに",
              "ruby": "<ruby>若<rt>わか</rt></ruby>いうちに",
              "role": "cause",
              "tag": "状态窗口"
            },
            {
              "text": "旅行したい",
              "ruby": "<ruby>旅行<rt>りょこう</rt></ruby>したい",
              "role": "core",
              "tag": "愿望动作"
            },
            {
              "text": "です。",
              "ruby": "です。",
              "role": "plain",
              "tag": "句尾"
            }
          ],
          "choices": [
            "趁年轻想旅行",
            "刚旅行回来",
            "每次旅行都累",
            "正要开始旅行"
          ],
          "answer": "趁年轻想旅行",
          "note": "うちに表示状态窗口尚未结束。",
          "audio": "若いうちに旅行したいです。"
        }
      ],
      "number": "18"
    },
    {
      "id": "g-13",
      "number": "19",
      "stage": "stage1",
      "level": "N2",
      "glyph": "わけ",
      "title": "「わけ」四连辨析",
      "subtitle": "把「わけ」当成“道理/缘由”，再区分难怪、未必、情理上不能和绝无可能。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "理由",
          "kana": "りゆう",
          "rubyHtml": "<ruby>理由<rt>りゆう</rt></ruby>",
          "meaning": "理由",
          "morae": [
            "り",
            "ゆ",
            "う"
          ],
          "pitch": 0,
          "bridge": "理由联想"
        },
        {
          "kanji": "結果",
          "kana": "けっか",
          "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>",
          "meaning": "结果",
          "morae": [
            "け",
            "っ",
            "か"
          ],
          "pitch": 0,
          "bridge": "结果联想"
        },
        {
          "kanji": "忙しい",
          "kana": "いそがしい",
          "rubyHtml": "<ruby>忙しい<rt>いそがしい</rt></ruby>",
          "meaning": "忙",
          "morae": [
            "い",
            "そ",
            "が",
            "し",
            "い"
          ],
          "pitch": 3,
          "bridge": "忙联想"
        },
        {
          "kanji": "参加する",
          "kana": "さんかする",
          "rubyHtml": "<ruby>参加する<rt>さんかする</rt></ruby>",
          "meaning": "参加",
          "morae": [
            "さ",
            "ん",
            "か",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "参加联想"
        },
        {
          "kanji": "約束",
          "kana": "やくそく",
          "rubyHtml": "<ruby>約束<rt>やくそく</rt></ruby>",
          "meaning": "约定",
          "morae": [
            "や",
            "く",
            "そ",
            "く"
          ],
          "pitch": 0,
          "bridge": "约定联想"
        },
        {
          "kanji": "可能",
          "kana": "かのう",
          "rubyHtml": "<ruby>可能<rt>かのう</rt></ruby>",
          "meaning": "可能",
          "morae": [
            "か",
            "の",
            "う"
          ],
          "pitch": 1,
          "bridge": "可能联想"
        }
      ],
      "lecture": {
        "coreIdea": "わけ = “道理/缘由”。わけだ是难怪，わけではない是 not necessarily，わけにはいかない是情理上不能，わけがない是绝无可能。",
        "englishAnalog": "英语 “That explains it / not necessarily / cannot in good conscience / there is no way” 分别对应四种「わけ」。",
        "formula": "普通形＋わけだ／わけではない／わけがない；动词辞书形＋わけにはいかない；名词・な形容词按结构加な或である。",
        "contrasts": [
          {
            "form": "忙しいわけだ",
            "sense": "难怪如此",
            "sample": "忙しいわけだ。"
          },
          {
            "form": "参加しないわけではない",
            "sense": "并非完全不参加",
            "sample": "参加しないわけではない。"
          },
          {
            "form": "約束を破るわけにはいかない",
            "sense": "情理上不能违约",
            "sample": "約束を破るわけにはいかない。"
          },
          {
            "form": "あるわけがない",
            "sense": "绝无可能",
            "sample": "そんなことがあるわけがない。"
          }
        ],
        "examples": [
          {
            "jp": "忙しいわけだ。",
            "rubyHtml": "<ruby>忙<rt>いそが</rt></ruby>しいわけだ。",
            "highlight": "わけだ",
            "zh": "难怪这么忙。"
          },
          {
            "jp": "参加しないわけではない。",
            "rubyHtml": "<ruby>参加<rt>さんか</rt></ruby>しないわけではない。",
            "highlight": "わけではない",
            "zh": "并不是不参加。"
          },
          {
            "jp": "約束を破るわけにはいかない。",
            "rubyHtml": "<ruby>約束<rt>やくそく</rt></ruby>を<ruby>破<rt>やぶ</rt></ruby>るわけにはいかない。",
            "highlight": "わけにはいかない",
            "zh": "情理上不能违约。"
          }
        ],
        "tip": "「わけではない」只否定全称，不等于完全相反。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "难怪",
          "prompt": "“难怪这么忙”。",
          "choices": [
            "忙しいわけだ。",
            "忙しいわけではない。",
            "忙しいわけにはいかない。",
            "忙しいわけがない。"
          ],
          "answer": "忙しいわけだ。",
          "note": "わけだ表示由理由推出结论。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "忙しいわけだ。"
        },
        {
          "type": "cloze",
          "meta": "部分否定",
          "prompt": "补成“并不是不参加”。",
          "choices": [
            "しないわけではない",
            "するわけだ",
            "するわけがない",
            "するわけにはいかない"
          ],
          "answer": "しないわけではない",
          "note": "わけではない表示部分否定。",
          "sentenceBefore": "参加",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>参加<rt>さんか</rt></ruby>",
          "rubyAfter": "。",
          "answerRuby": "しないわけではない",
          "translationHint": "并不是不参加。",
          "audio": "参加しないわけではない。"
        },
        {
          "type": "choice",
          "meta": "情理限制",
          "prompt": "“情理上不能违约”。",
          "choices": [
            "約束を破るわけにはいかない。",
            "約束を破るわけではない。",
            "約束を破るわけだ。",
            "約束を破るわけがない。"
          ],
          "answer": "約束を破るわけにはいかない。",
          "note": "含社会道义限制。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "約束を破るわけにはいかない。"
        },
        {
          "type": "choice",
          "meta": "绝无可能",
          "prompt": "“绝无可能发生那种事”。",
          "choices": [
            "そんなことがあるわけがない。",
            "そんなことがあるわけだ。",
            "そんなことがあるわけではない。",
            "そんなことがあるわけにはいかない。"
          ],
          "answer": "そんなことがあるわけがない。",
          "note": "わけがない表示强烈不可能。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "そんなことがあるわけがない。"
        }
      ]
    },
    {
      "id": "g-14",
      "number": "20",
      "stage": "stage1",
      "level": "N2",
      "glyph": "ものだ・ことだ",
      "title": "规劝、感叹与常识",
      "subtitle": "「ものだ」说常理、回忆和感叹，「ことだ」给出建议或规劝。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "勉強する",
          "kana": "べんきょうする",
          "rubyHtml": "<ruby>勉強する<rt>べんきょうする</rt></ruby>",
          "meaning": "学习",
          "morae": [
            "べ",
            "ん",
            "き",
            "ょ",
            "う",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "学习联想"
        },
        {
          "kanji": "努力する",
          "kana": "どりょくする",
          "rubyHtml": "<ruby>努力する<rt>どりょくする</rt></ruby>",
          "meaning": "努力",
          "morae": [
            "ど",
            "り",
            "ょ",
            "く",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "努力联想"
        },
        {
          "kanji": "子ども",
          "kana": "こども",
          "rubyHtml": "<ruby>子ども<rt>こども</rt></ruby>",
          "meaning": "孩子",
          "morae": [
            "こ",
            "ど",
            "も"
          ],
          "pitch": 1,
          "bridge": "孩子联想"
        },
        {
          "kanji": "昔",
          "kana": "むかし",
          "rubyHtml": "<ruby>昔<rt>むかし</rt></ruby>",
          "meaning": "从前",
          "morae": [
            "む",
            "か",
            "し"
          ],
          "pitch": 0,
          "bridge": "从前联想"
        },
        {
          "kanji": "大切",
          "kana": "たいせつ",
          "rubyHtml": "<ruby>大切<rt>たいせつ</rt></ruby>",
          "meaning": "重要",
          "morae": [
            "た",
            "い",
            "せ",
            "つ"
          ],
          "pitch": 1,
          "bridge": "重要联想"
        },
        {
          "kanji": "健康",
          "kana": "けんこう",
          "rubyHtml": "<ruby>健康<rt>けんこう</rt></ruby>",
          "meaning": "健康",
          "morae": [
            "け",
            "ん",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "健康联想"
        }
      ],
      "lecture": {
        "coreIdea": "ものだ把话放进“大家知道的道理”或“过去常常如此”的框里；ことだ像老师指路线说“你该这样做”。",
        "englishAnalog": "英语 “One should study / I used to play / It is important to…” 对应「勉強するものだ／遊んだものだ／勉強することだ」。",
        "formula": "动词辞书形＋ものだ（常理）；た形＋ものだ（回忆）；辞书形／ない形＋ことだ（建议或劝阻）。",
        "contrasts": [
          {
            "form": "努力するものだ",
            "sense": "常理",
            "sample": "人は努力するものだ。"
          },
          {
            "form": "遊んだものだ",
            "sense": "过去回忆",
            "sample": "昔はよく遊んだものだ。"
          },
          {
            "form": "運動することだ",
            "sense": "建议",
            "sample": "健康のために運動することだ。"
          },
          {
            "form": "無理をしないことだ",
            "sense": "劝阻",
            "sample": "無理をしないことだ。"
          }
        ],
        "examples": [
          {
            "jp": "人は努力するものだ。",
            "rubyHtml": "<ruby>人<rt>ひと</rt></ruby>は<ruby>努力<rt>どりょく</rt></ruby>するものだ。",
            "highlight": "ものだ",
            "zh": "人本来就应当努力。"
          },
          {
            "jp": "昔はよく遊んだものだ。",
            "rubyHtml": "<ruby>昔<rt>むかし</rt></ruby>はよく<ruby>遊<rt>あそ</rt></ruby>んだものだ。",
            "highlight": "たものだ",
            "zh": "从前经常玩耍。"
          },
          {
            "jp": "健康のために運動することだ。",
            "rubyHtml": "<ruby>健康<rt>けんこう</rt></ruby>のために<ruby>運動<rt>うんどう</rt></ruby>することだ。",
            "highlight": "ことだ",
            "zh": "为了健康应当运动。"
          }
        ],
        "tip": "「ことだ」是建议，不是对所有对象都合适的命令。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "常理",
          "prompt": "“人本来就应当努力”。",
          "choices": [
            "人は努力するものだ。",
            "人は努力することだ。",
            "人は努力したものだ。",
            "人は努力しないものだ。"
          ],
          "answer": "人は努力するものだ。",
          "note": "辞书形＋ものだ讲常理。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "人は努力するものだ。"
        },
        {
          "type": "cloze",
          "meta": "回忆",
          "prompt": "补成“从前经常玩耍”。",
          "choices": [
            "遊んだものだ",
            "遊ぶことだ",
            "遊ばないことだ",
            "遊ぶはずだ"
          ],
          "answer": "遊んだものだ",
          "note": "た形＋ものだ表示回忆。",
          "sentenceBefore": "昔はよく",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>昔<rt>むかし</rt></ruby>はよく",
          "rubyAfter": "。",
          "answerRuby": "<ruby>遊<rt>あそ</rt></ruby>んだものだ",
          "translationHint": "从前经常玩耍。",
          "audio": "昔はよく遊んだものだ。"
        },
        {
          "type": "choice",
          "meta": "建议",
          "prompt": "“为了健康应当运动”。",
          "choices": [
            "健康のために運動することだ。",
            "健康のために運動するものだ。",
            "健康のために運動したことだ。",
            "健康のために運動しないことだ。"
          ],
          "answer": "健康のために運動することだ。",
          "note": "辞书形＋ことだ表示建议。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "健康のために運動することだ。"
        },
        {
          "type": "choice",
          "meta": "劝阻",
          "prompt": "“不要勉强”。",
          "choices": [
            "無理をしないことだ。",
            "無理をするものだ。",
            "無理をしたことだ。",
            "無理をしないものだ。"
          ],
          "answer": "無理をしないことだ。",
          "note": "ない形＋ことだ用于劝阻。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "無理をしないことだ。"
        }
      ]
    },
    {
      "id": "g-15",
      "number": "21",
      "stage": "stage1",
      "level": "N2",
      "glyph": "に違いない・はずだ",
      "title": "确信与按理推断",
      "subtitle": "「に違いない」是强烈确信，「はずだ」根据计划或证据推断。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "成功",
          "kana": "せいこう",
          "rubyHtml": "<ruby>成功<rt>せいこう</rt></ruby>",
          "meaning": "成功",
          "morae": [
            "せ",
            "い",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "成功联想"
        },
        {
          "kanji": "計画",
          "kana": "けいかく",
          "rubyHtml": "<ruby>計画<rt>けいかく</rt></ruby>",
          "meaning": "计划",
          "morae": [
            "け",
            "い",
            "か",
            "く"
          ],
          "pitch": 1,
          "bridge": "计划联想"
        },
        {
          "kanji": "到着する",
          "kana": "とうちゃくする",
          "rubyHtml": "<ruby>到着する<rt>とうちゃくする</rt></ruby>",
          "meaning": "到达",
          "morae": [
            "と",
            "う",
            "ち",
            "ゃ",
            "く",
            "す",
            "る"
          ],
          "pitch": 0,
          "bridge": "到达联想"
        },
        {
          "kanji": "電車",
          "kana": "でんしゃ",
          "rubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>",
          "meaning": "电车",
          "morae": [
            "で",
            "ん",
            "し",
            "ゃ"
          ],
          "pitch": 0,
          "bridge": "电车联想"
        },
        {
          "kanji": "正しい",
          "kana": "ただしい",
          "rubyHtml": "<ruby>正しい<rt>ただしい</rt></ruby>",
          "meaning": "正确",
          "morae": [
            "た",
            "だ",
            "し",
            "い"
          ],
          "pitch": 3,
          "bridge": "正确联想"
        },
        {
          "kanji": "結果",
          "kana": "けっか",
          "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>",
          "meaning": "结果",
          "morae": [
            "け",
            "っ",
            "か"
          ],
          "pitch": 0,
          "bridge": "结果联想"
        }
      ],
      "lecture": {
        "coreIdea": "两者都能译成“应该”，但違いない是说话人拍板，はずだ是拿计划或证据推演出来。",
        "englishAnalog": "英语 “must be true” 接近「に違いない」；“should be here according to the schedule” 接近「はずだ」。",
        "formula": "普通形＋に違いない／はずだ；名词・な形容词可接「であるはずだ」「であるに違いない」。",
        "contrasts": [
          {
            "form": "成功したに違いない",
            "sense": "强烈确信",
            "sample": "彼は成功したに違いない。"
          },
          {
            "form": "到着するはずだ",
            "sense": "按计划推断",
            "sample": "電車は八時に到着するはずだ。"
          },
          {
            "form": "正しいはずがない",
            "sense": "按证据不可能",
            "sample": "その答えが正しいはずがない。"
          }
        ],
        "examples": [
          {
            "jp": "彼は成功したに違いない。",
            "rubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>成功<rt>せいこう</rt></ruby>したに違いない。",
            "highlight": "に違いない",
            "zh": "他一定成功了。"
          },
          {
            "jp": "電車は八時に到着するはずだ。",
            "rubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>は八時に<ruby>到着<rt>とうちゃく</rt></ruby>するはずだ。",
            "highlight": "はずだ",
            "zh": "电车按理八点到达。"
          },
          {
            "jp": "その答えが正しいはずがない。",
            "rubyHtml": "その<ruby>答<rt>こた</rt></ruby>えが<ruby>正<rt>ただ</rt></ruby>しいはずがない。",
            "highlight": "はずがない",
            "zh": "那个答案不可能正确。"
          }
        ],
        "tip": "「はずがない」是否定按理可能性，不是单纯的「ない」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "确信",
          "prompt": "“他一定成功了”。",
          "choices": [
            "彼は成功したに違いない。",
            "彼は成功したはずではない。",
            "彼は成功したことだ。",
            "彼は成功したものだ。"
          ],
          "answer": "彼は成功したに違いない。",
          "note": "强烈确信用に違いない。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "彼は成功したに違いない。"
        },
        {
          "type": "cloze",
          "meta": "按理",
          "prompt": "补成“电车按理八点到达”。",
          "choices": [
            "到着するはずだ",
            "到着することだ",
            "到着したものだ",
            "到着するわけがない"
          ],
          "answer": "到着するはずだ",
          "note": "计划或证据推断用はずだ。",
          "sentenceBefore": "電車は八時に",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>電車<rt>でんしゃ</rt></ruby>は八時に",
          "rubyAfter": "。",
          "answerRuby": "<ruby>到着<rt>とうちゃく</rt></ruby>するはずだ",
          "translationHint": "电车按理八点到达。",
          "audio": "電車は八時に到着するはずだ。"
        },
        {
          "type": "choice",
          "meta": "否定推断",
          "prompt": "“那个答案不可能正确”。",
          "choices": [
            "その答えが正しいはずがない。",
            "その答えが正しいに違いない。",
            "その答えが正しいことだ。",
            "その答えが正しいものだ。"
          ],
          "answer": "その答えが正しいはずがない。",
          "note": "按理不可能。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "その答えが正しいはずがない。"
        },
        {
          "type": "choice",
          "meta": "区别",
          "prompt": "依据计划推断时优先选择。",
          "choices": [
            "はずだ",
            "に違いない",
            "ものだ",
            "ことだ"
          ],
          "answer": "はずだ",
          "note": "按计划或证据用はずだ。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "はずだ"
        }
      ]
    },
    {
      "id": "g-16",
      "number": "22",
      "stage": "stage1",
      "level": "N2",
      "glyph": "わけではない・とは限らない",
      "title": "部分否定与不一定",
      "subtitle": "「わけではない」保留例外，「とは限らない」否定必然保证。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "全員",
          "kana": "ぜんいん",
          "rubyHtml": "<ruby>全員<rt>ぜんいん</rt></ruby>",
          "meaning": "全员",
          "morae": [
            "ぜ",
            "ん",
            "い",
            "ん"
          ],
          "pitch": 0,
          "bridge": "全员联想"
        },
        {
          "kanji": "賛成",
          "kana": "さんせい",
          "rubyHtml": "<ruby>賛成<rt>さんせい</rt></ruby>",
          "meaning": "赞成",
          "morae": [
            "さ",
            "ん",
            "せ",
            "い"
          ],
          "pitch": 0,
          "bridge": "赞成联想"
        },
        {
          "kanji": "高い",
          "kana": "たかい",
          "rubyHtml": "<ruby>高い<rt>たかい</rt></ruby>",
          "meaning": "贵",
          "morae": [
            "た",
            "か",
            "い"
          ],
          "pitch": 2,
          "bridge": "贵联想"
        },
        {
          "kanji": "品質",
          "kana": "ひんしつ",
          "rubyHtml": "<ruby>品質<rt>ひんしつ</rt></ruby>",
          "meaning": "品质",
          "morae": [
            "ひ",
            "ん",
            "し",
            "つ"
          ],
          "pitch": 0,
          "bridge": "品质联想"
        },
        {
          "kanji": "成功",
          "kana": "せいこう",
          "rubyHtml": "<ruby>成功<rt>せいこう</rt></ruby>",
          "meaning": "成功",
          "morae": [
            "せ",
            "い",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "成功联想"
        },
        {
          "kanji": "必ず",
          "kana": "かならず",
          "rubyHtml": "<ruby>必ず<rt>かならず</rt></ruby>",
          "meaning": "一定",
          "morae": [
            "か",
            "な",
            "ら",
            "ず"
          ],
          "pitch": 1,
          "bridge": "一定联想"
        }
      ],
      "lecture": {
        "coreIdea": "「わけではない」回头否定整个命题，常留例外；「とは限らない」说规律没有百分之百保证，像统计判断。",
        "englishAnalog": "英语 “not necessarily” 可对应两者；“not always” 更接近「とは限らない」。",
        "formula": "普通形＋わけではない／とは限らない；名词・な形容词可用「であるわけではない」。",
        "contrasts": [
          {
            "form": "全員が賛成したわけではない",
            "sense": "并非全员赞成",
            "sample": "全員が賛成したわけではない。"
          },
          {
            "form": "高ければ品質がよいとは限らない",
            "sense": "贵不一定品质好",
            "sample": "高ければ品質がよいとは限らない。"
          },
          {
            "form": "必ず成功するとは限らない",
            "sense": "没有必然保证",
            "sample": "必ず成功するとは限らない。"
          }
        ],
        "examples": [
          {
            "jp": "全員が賛成したわけではない。",
            "rubyHtml": "<ruby>全員<rt>ぜんいん</rt></ruby>が<ruby>賛成<rt>さんせい</rt></ruby>したわけではない。",
            "highlight": "わけではない",
            "zh": "并非全员赞成。"
          },
          {
            "jp": "高ければ品質がよいとは限らない。",
            "rubyHtml": "<ruby>高<rt>たか</rt></ruby>ければ<ruby>品質<rt>ひんしつ</rt></ruby>がよいとは限らない。",
            "highlight": "とは限らない",
            "zh": "贵不一定品质好。"
          },
          {
            "jp": "必ず成功するとは限らない。",
            "rubyHtml": "<ruby>必<rt>かなら</rt></ruby>ず<ruby>成功<rt>せいこう</rt></ruby>するとは限らない。",
            "highlight": "とは限らない",
            "zh": "不一定会成功。"
          }
        ],
        "tip": "名词或な形容词前接正式「わけではない」常用「である」。"
      },
      "questions": [
        {
          "type": "dissect",
          "meta": "解剖①",
          "prompt": "判断否定范围。",
          "choices": [
            "并非全员赞成",
            "全员都反对",
            "全员一定赞成",
            "没有人表态"
          ],
          "answer": "并非全员赞成",
          "note": "保留例外。",
          "audio": "今回発表された制度変更について、参加した全員が賛成したわけではない。",
          "segments": [
            {
              "text": "今回発表された制度変更について、",
              "ruby": "<ruby>今回<rt>こんかい</rt></ruby><ruby>発表<rt>はっぴょう</rt></ruby>された<ruby>制度変更<rt>せいどへんこう</rt></ruby>について、",
              "role": "modifier",
              "tag": "背景"
            },
            {
              "text": "参加した全員が",
              "ruby": "<ruby>参加<rt>さんか</rt></ruby>した<ruby>全員<rt>ぜんいん</rt></ruby>が",
              "role": "subject",
              "tag": "参与者主语"
            },
            {
              "text": "賛成したわけではない。",
              "ruby": "<ruby>賛成<rt>さんせい</rt></ruby>したわけではない。",
              "role": "core",
              "tag": "部分否定"
            }
          ]
        },
        {
          "type": "dissect",
          "meta": "解剖②",
          "prompt": "区分价格与品质的非必然关系。",
          "choices": [
            "贵不一定品质好",
            "贵就一定品质好",
            "品质一定差",
            "没有价格信息"
          ],
          "answer": "贵不一定品质好",
          "note": "否定必然性。",
          "audio": "市場では商品の価格が高ければ、必ずしも品質がよいとは限らない。",
          "segments": [
            {
              "text": "市場では",
              "ruby": "<ruby>市場<rt>しじょう</rt></ruby>では",
              "role": "modifier",
              "tag": "范围"
            },
            {
              "text": "商品の価格が高ければ、",
              "ruby": "<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>価格<rt>かかく</rt></ruby>が<ruby>高<rt>たか</rt></ruby>ければ、",
              "role": "cause",
              "tag": "价格条件"
            },
            {
              "text": "必ずしも品質がよいとは限らない。",
              "ruby": "<ruby>必<rt>かなら</rt></ruby>ずしも<ruby>品質<rt>ひんしつ</rt></ruby>がよいとは<ruby>限<rt>かぎ</rt></ruby>らない。",
              "role": "core",
              "tag": "不一定"
            }
          ]
        },
        {
          "type": "choice",
          "meta": "不一定",
          "prompt": "“不一定会成功”。",
          "choices": [
            "必ず成功するとは限らない。",
            "必ず成功するわけだ。",
            "必ず成功するものだ。",
            "必ず成功するに違いない。"
          ],
          "answer": "必ず成功するとは限らない。",
          "note": "必ず与とは限らない构成不确定。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "必ず成功するとは限らない。"
        },
        {
          "type": "choice",
          "meta": "范围",
          "prompt": "“并非全员赞成”优先用。",
          "choices": [
            "わけではない",
            "とは限らない",
            "に違いない",
            "はずだ"
          ],
          "answer": "わけではない",
          "note": "否定整句命题。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "わけではない"
        }
      ]
    },
    {
      "id": "gx-n2-1",
      "stage": "stage1",
      "level": "N2",
      "glyph": "につれ",
      "title": "伴随变化与基准",
      "subtitle": "把趋势、依据与正式场合一次分清",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "増加",
          "kana": "ぞうか",
          "rubyHtml": "<ruby>増加<rt>ぞうか</rt></ruby>",
          "meaning": "增加",
          "morae": [
            "ぞ",
            "う",
            "か"
          ],
          "pitch": 1,
          "bridge": "像数字向上增长"
        },
        {
          "kanji": "変化",
          "kana": "へんか",
          "rubyHtml": "<ruby>変化<rt>へんか</rt></ruby>",
          "meaning": "变化",
          "morae": [
            "へ",
            "ん",
            "か"
          ],
          "pitch": 1,
          "bridge": "へん化成趋势"
        },
        {
          "kanji": "基準",
          "kana": "きじゅん",
          "rubyHtml": "<ruby>基準<rt>きじゅん</rt></ruby>",
          "meaning": "基准",
          "morae": [
            "き",
            "じゅ",
            "ん"
          ],
          "pitch": 1,
          "bridge": "判断标准"
        },
        {
          "kanji": "資料",
          "kana": "しりょう",
          "rubyHtml": "<ruby>資料<rt>しりょう</rt></ruby>",
          "meaning": "资料",
          "morae": [
            "し",
            "りょ",
            "う"
          ],
          "pitch": 0,
          "bridge": "资料作依据"
        },
        {
          "kanji": "開始",
          "kana": "かいし",
          "rubyHtml": "<ruby>開始<rt>かいし</rt></ruby>",
          "meaning": "开始",
          "morae": [
            "か",
            "い",
            "し"
          ],
          "pitch": 1,
          "bridge": "事情开始"
        },
        {
          "kanji": "手続き",
          "kana": "てつづき",
          "rubyHtml": "<ruby>手続き<rt>てつづき</rt></ruby>",
          "meaning": "手续",
          "morae": [
            "て",
            "つ",
            "づ",
            "き"
          ],
          "pitch": 3,
          "bridge": "手续一环接一环"
        }
      ],
      "lecture": {
        "coreIdea": "「にしたがって／につれて」都把前项当作变化的轨道，后项跟着移动；「をもとに」只说明依据；「に際して」把场合郑重地框出来。",
        "englishAnalog": "“as／along with …” 对应「にしたがって・につれて」，“based on …” 对应「をもとに」，“on the occasion of …” 对应「に際して」。",
        "formula": "名词・动词辞书形＋にしたがって／につれて；名词＋をもとに（して）；名词＋に際して（は）。",
        "contrasts": [
          {
            "form": "増加にしたがって",
            "sense": "随变化同步",
            "sample": "人口の増加にしたがって、制度も変化した。"
          },
          {
            "form": "変化につれて",
            "sense": "伴随渐进变化",
            "sample": "環境の変化につれて、方針も変わる。"
          },
          {
            "form": "資料をもとに",
            "sense": "以资料为依据",
            "sample": "資料をもとに基準を決める。"
          },
          {
            "form": "開始に際して",
            "sense": "在正式场合之际",
            "sample": "手続きの開始に際して、資料を確認する。"
          }
        ],
        "examples": [
          {
            "jp": "人口の増加にしたがって、制度も変化した。",
            "rubyHtml": "<ruby>人口<rt>じんこう</rt></ruby>の<ruby>増加<rt>ぞうか</rt></ruby>にしたがって、<ruby>制度<rt>せいど</rt></ruby>も<ruby>変化<rt>へんか</rt></ruby>した。",
            "highlight": "増加にしたがって",
            "zh": "随着人口增加，制度也发生了变化。"
          },
          {
            "jp": "資料をもとに基準を決める。",
            "rubyHtml": "<ruby>資料<rt>しりょう</rt></ruby>をもとに<ruby>基準<rt>きじゅん</rt></ruby>を<ruby>決<rt>き</rt></ruby>める。",
            "highlight": "をもとに",
            "zh": "以资料为依据决定基准。"
          },
          {
            "jp": "手続きの開始に際して、資料を確認する。",
            "rubyHtml": "<ruby>手続<rt>てつづき</rt></ruby>きの<ruby>開始<rt>かいし</rt></ruby>に際して、<ruby>資料<rt>しりょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する。",
            "highlight": "に際して",
            "zh": "在手续开始之际确认资料。"
          }
        ],
        "tip": "描述两条一起变的趋势用「にしたがって／につれて」，单纯说明依据则用「をもとに」，不要混用。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "用法辨析",
          "prompt": "“随着环境变化，方针也改变”应选哪句？",
          "choices": [
            "環境の変化につれて、方針も変わる。",
            "環境の変化をもとに、方針も変わる。",
            "環境の変化に際して、方針も変わる。",
            "環境の変化にしたがって、方針を決める。"
          ],
          "answer": "環境の変化につれて、方針も変わる。",
          "note": "前后是同步趋势，用「につれて」。",
          "displayJp": "方針も変わる。",
          "displayRuby": "方針も変わる。",
          "audio": "方針も変わる。"
        },
        {
          "type": "cloze",
          "meta": "接续",
          "prompt": "补成“以资料为依据决定基准”。",
          "choices": [
            "をもとに",
            "につれて",
            "に際して",
            "にしたがって"
          ],
          "answer": "をもとに",
          "note": "「をもとに」后接依据得出的判断。",
          "sentenceBefore": "資料",
          "sentenceAfter": "基準を決める。",
          "rubyBefore": "<ruby>資料<rt>しりょう</rt></ruby>",
          "rubyAfter": "<ruby>基準<rt>きじゅん</rt></ruby>を<ruby>決<rt>き</rt></ruby>める。",
          "translationHint": "以资料为依据决定基准。",
          "audio": "資料をもとに基準を決める。"
        },
        {
          "type": "star_order",
          "meta": "固定搭配",
          "prompt": "按正确语序排列四个词块（第 1 格为考场 ★ 位）",
          "prefix": "今回は",
          "suffix": "。",
          "rubyPrefix": "今回は",
          "rubySuffix": "。",
          "tokens": [
            "基準を",
            "資料をもとに",
            "決める",
            "慎重に"
          ],
          "answerOrder": [
            "資料をもとに",
            "慎重に",
            "基準を",
            "決める"
          ],
          "starIndex": 0,
          "audio": "今回は資料をもとに慎重に基準を決める。",
          "note": "「をもとに」必须紧跟依据名词，后面接判断。"
        },
        {
          "type": "dissect",
          "meta": "长句拆解",
          "prompt": "找出“随着增加而变化”的主干。",
          "segments": [
            {
              "text": "需要の増加にしたがって、",
              "ruby": "<ruby>需要<rt>じゅよう</rt></ruby>の<ruby>増加<rt>ぞうか</rt></ruby>にしたがって、",
              "role": "cause",
              "tag": "变化条件"
            },
            {
              "text": "供給の構成も",
              "ruby": "<ruby>供給<rt>きょうきゅう</rt></ruby>の<ruby>構成<rt>こうせい</rt></ruby>も",
              "role": "subject",
              "tag": "同步主语"
            },
            {
              "text": "変化する。",
              "ruby": "<ruby>変化<rt>へんか</rt></ruby>する。",
              "role": "core",
              "tag": "核心谓语"
            }
          ],
          "choices": [
            "供给构成也会变化",
            "只依据资料决定",
            "手续正式开始",
            "需求停止增加"
          ],
          "answer": "供给构成也会变化",
          "note": "「にしたがって」后的主句是供给构成发生变化。",
          "audio": "需要の増加にしたがって、供給の構成も変化する。"
        }
      ],
      "number": "23"
    },
    {
      "id": "gx-n2-2",
      "stage": "stage1",
      "level": "N2",
      "glyph": "ものの",
      "title": "逆接、让步与顺接",
      "subtitle": "四个连接词把承认、反差和责任分开",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "計画",
          "kana": "けいかく",
          "rubyHtml": "<ruby>計画<rt>けいかく</rt></ruby>",
          "meaning": "计划",
          "morae": [
            "け",
            "い",
            "か",
            "く"
          ],
          "pitch": 1,
          "bridge": "纸上安排"
        },
        {
          "kanji": "実施",
          "kana": "じっし",
          "rubyHtml": "<ruby>実施<rt>じっし</rt></ruby>",
          "meaning": "实施",
          "morae": [
            "じ",
            "っ",
            "し"
          ],
          "pitch": 1,
          "bridge": "把计划落地"
        },
        {
          "kanji": "結果",
          "kana": "けっか",
          "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>",
          "meaning": "结果",
          "morae": [
            "け",
            "っ",
            "か"
          ],
          "pitch": 0,
          "bridge": "事情最后的结果"
        },
        {
          "kanji": "反対",
          "kana": "はんたい",
          "rubyHtml": "<ruby>反対<rt>はんたい</rt></ruby>",
          "meaning": "反对",
          "morae": [
            "は",
            "ん",
            "た",
            "い"
          ],
          "pitch": 0,
          "bridge": "意见相反"
        },
        {
          "kanji": "困難",
          "kana": "こんなん",
          "rubyHtml": "<ruby>困難<rt>こんなん</rt></ruby>",
          "meaning": "困难",
          "morae": [
            "こ",
            "ん",
            "な",
            "ん"
          ],
          "pitch": 1,
          "bridge": "事情不容易"
        },
        {
          "kanji": "責任",
          "kana": "せきにん",
          "rubyHtml": "<ruby>責任<rt>せきにん</rt></ruby>",
          "meaning": "责任",
          "morae": [
            "せ",
            "き",
            "に",
            "ん"
          ],
          "pitch": 0,
          "bridge": "应承担的责任"
        }
      ],
      "lecture": {
        "coreIdea": "「ものの」是承认前项后转折，语气平稳；「にもかかわらず」强调结果违背预期；「つつも」承认心里知道却仍做；「からには」把既然如此的责任推到后项。",
        "englishAnalog": "“although” 可对应「ものの」，“despite” 对应「にもかかわらず」，“while knowing yet” 对应「つつも」，“now that／since” 对应「からには」。",
        "formula": "普通形＋ものの；普通形＋にもかかわらず；动词ます形去ます＋つつも；普通形＋からには。",
        "contrasts": [
          {
            "form": "実施したものの",
            "sense": "承认后转折",
            "sample": "計画は実施したものの、結果は出なかった。"
          },
          {
            "form": "反対があったにもかかわらず",
            "sense": "尽管仍然",
            "sample": "反対があったにもかかわらず、計画を実施した。"
          },
          {
            "form": "困難だと知りつつも",
            "sense": "明知却仍然",
            "sample": "困難だと知りつつも、計画を続けた。"
          },
          {
            "form": "責任者であるからには",
            "sense": "既然身份如此",
            "sample": "責任者であるからには、結果を出す。"
          }
        ],
        "examples": [
          {
            "jp": "計画は実施したものの、結果は出なかった。",
            "rubyHtml": "<ruby>計画<rt>けいかく</rt></ruby>は<ruby>実施<rt>じっし</rt></ruby>したものの、<ruby>結果<rt>けっか</rt></ruby>は<ruby>出<rt>で</rt></ruby>なかった。",
            "highlight": "ものの",
            "zh": "计划虽然实施了，却没有结果。"
          },
          {
            "jp": "反対があったにもかかわらず、計画を実施した。",
            "rubyHtml": "<ruby>反対<rt>はんたい</rt></ruby>があったにもかかわらず、<ruby>計画<rt>けいかく</rt></ruby>を<ruby>実施<rt>じっし</rt></ruby>した。",
            "highlight": "にもかかわらず",
            "zh": "尽管有反对，仍实施了计划。"
          },
          {
            "jp": "困難だと知りつつも、計画を続けた。",
            "rubyHtml": "<ruby>困難<rt>こんなん</rt></ruby>だと<ruby>知<rt>し</rt></ruby>りつつも、<ruby>計画<rt>けいかく</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた。",
            "highlight": "つつも",
            "zh": "明知困难，却仍继续计划。"
          }
        ],
        "tip": "看到「からには」就检查后项是否是责任、决心或当然要求，单纯事实转折不要套用。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "逆接辨析",
          "prompt": "“计划虽然实施了，却没有结果”应选哪句？",
          "choices": [
            "計画は実施したものの、結果は出なかった。",
            "計画は実施したからには、結果は出なかった。",
            "計画は実施しつつも、結果は出なかった。",
            "計画は実施したにもかかわらず、結果を出す。"
          ],
          "answer": "計画は実施したものの、結果は出なかった。",
          "note": "平稳承认前项后转折，用「ものの」。",
          "displayJp": "結果は出なかった。",
          "displayRuby": "結果は出なかった。",
          "audio": "結果は出なかった。"
        },
        {
          "type": "star_order",
          "meta": "真题级排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "担当者は",
          "suffix": "。",
          "rubyPrefix": "担当者は",
          "rubySuffix": "。",
          "tokens": [
            "計画を",
            "困難だと",
            "実施した。",
            "知りつつも"
          ],
          "answerOrder": [
            "困難だと",
            "知りつつも",
            "計画を",
            "実施した。"
          ],
          "starIndex": 1,
          "audio": "担当者は困難だと知りつつも計画を実施した。。",
          "note": "「知りつつも」整体接在认知内容后，后项才是实际行动。"
        },
        {
          "type": "dissect",
          "meta": "真题级长句",
          "prompt": "尽管有反对，句子的落点是什么？",
          "segments": [
            {
              "text": "反対があったにもかかわらず、",
              "ruby": "<ruby>反対<rt>はんたい</rt></ruby>があったにもかかわらず、",
              "role": "pivot",
              "tag": "让步前项"
            },
            {
              "text": "計画は",
              "ruby": "<ruby>計画<rt>けいかく</rt></ruby>は",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "実施され、結果が出た。",
              "ruby": "<ruby>実施<rt>じっし</rt></ruby>され、<ruby>結果<rt>けっか</rt></ruby>が<ruby>出<rt>で</rt></ruby>た。",
              "role": "core",
              "tag": "核心结果"
            }
          ],
          "choices": [
            "计划仍被实施并产生结果",
            "计划因反对而取消",
            "只有反对没有计划",
            "结果完全没有出现"
          ],
          "answer": "计划仍被实施并产生结果",
          "note": "「にもかかわらず」后的结果违背前项预期。",
          "audio": "反対があったにもかかわらず、計画は実施され、結果が出た。"
        },
        {
          "type": "cloze",
          "meta": "既然责任",
          "prompt": "补成“既然是责任者，就要拿出结果”。",
          "choices": [
            "からには",
            "ものの",
            "つつも",
            "にもかかわらず"
          ],
          "answer": "からには",
          "note": "「からには」引出既然身份成立后的责任。",
          "sentenceBefore": "責任者である",
          "sentenceAfter": "、結果を出す。",
          "rubyBefore": "<ruby>責任者<rt>せきにんしゃ</rt></ruby>である",
          "rubyAfter": "、<ruby>結果<rt>けっか</rt></ruby>を<ruby>出<rt>だ</rt></ruby>す。",
          "translationHint": "既然是责任者，就要拿出结果。",
          "audio": "責任者であるからには、結果を出す。"
        }
      ],
      "number": "24"
    },
    {
      "id": "g-17",
      "number": "25",
      "stage": "stage2",
      "level": "N1",
      "glyph": "ざるを得ない・べからず",
      "title": "不得不与禁止",
      "subtitle": "「ざるを得ない」是排除其他选择后只好做，「べからず」是公告式禁止。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "受け入れる",
          "kana": "うけいれる",
          "rubyHtml": "<ruby>受け入れる<rt>うけいれる</rt></ruby>",
          "meaning": "接受",
          "morae": [
            "う",
            "け",
            "い",
            "れ",
            "る"
          ],
          "pitch": 0,
          "bridge": "接受联想"
        },
        {
          "kanji": "変更",
          "kana": "へんこう",
          "rubyHtml": "<ruby>変更<rt>へんこう</rt></ruby>",
          "meaning": "变更",
          "morae": [
            "へ",
            "ん",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "变更联想"
        },
        {
          "kanji": "決定",
          "kana": "けってい",
          "rubyHtml": "<ruby>決定<rt>けってい</rt></ruby>",
          "meaning": "决定",
          "morae": [
            "け",
            "っ",
            "て",
            "い"
          ],
          "pitch": 0,
          "bridge": "决定联想"
        },
        {
          "kanji": "立ち入る",
          "kana": "たちいる",
          "rubyHtml": "<ruby>立ち入る<rt>たちいる</rt></ruby>",
          "meaning": "进入",
          "morae": [
            "た",
            "ち",
            "い",
            "る"
          ],
          "pitch": 0,
          "bridge": "进入联想"
        },
        {
          "kanji": "事情",
          "kana": "じじょう",
          "rubyHtml": "<ruby>事情<rt>じじょう</rt></ruby>",
          "meaning": "情况",
          "morae": [
            "じ",
            "じ",
            "ょ",
            "う"
          ],
          "pitch": 0,
          "bridge": "情况联想"
        },
        {
          "kanji": "禁止",
          "kana": "きんし",
          "rubyHtml": "<ruby>禁止<rt>きんし</rt></ruby>",
          "meaning": "禁止",
          "morae": [
            "き",
            "ん",
            "し"
          ],
          "pitch": 0,
          "bridge": "禁止联想"
        }
      ],
      "lecture": {
        "coreIdea": "一个句型逼你行动，一个句型阻止行动：先判断句子是在说“只能做”还是“绝不能做”。",
        "englishAnalog": "英语 “have no choice but to” 对应「ざるを得ない」；“must not” 对应「べからず」。",
        "formula": "动词ない形去ない＋ざるを得ない；する→せざるを得ない；动词辞书形＋べからず；する→すべからず。",
        "contrasts": [
          {
            "form": "受け入れざるを得ない",
            "sense": "不得不接受",
            "sample": "決定を受け入れざるを得ない。"
          },
          {
            "form": "立ち入るべからず",
            "sense": "禁止进入",
            "sample": "ここに立ち入るべからず。"
          },
          {
            "form": "余儀なくされる",
            "sense": "被迫",
            "sample": "計画変更を余儀なくされた。"
          }
        ],
        "examples": [
          {
            "jp": "事情を考えれば、決定を受け入れざるを得ない。",
            "rubyHtml": "<ruby>事情<rt>じじょう</rt></ruby>を考えれば、<ruby>決定<rt>けってい</rt></ruby>を<ruby>受<rt>う</rt></ruby>け入れざるを得ない。",
            "highlight": "ざるを得ない",
            "zh": "考虑情况只能接受决定。"
          },
          {
            "jp": "ここに立ち入るべからず。",
            "rubyHtml": "ここに<ruby>立<rt>た</rt></ruby>ち<ruby>入<rt>い</rt></ruby>るべからず。",
            "highlight": "べからず",
            "zh": "禁止进入此处。"
          },
          {
            "jp": "計画変更を余儀なくされた。",
            "rubyHtml": "<ruby>計画<rt>けいかく</rt></ruby><ruby>変更<rt>へんこう</rt></ruby>を<ruby>余儀<rt>よぎ</rt></ruby>なくされた。",
            "highlight": "余儀なくされた",
            "zh": "计划被迫变更。"
          }
        ],
        "tip": "「する」的「ざる」形是「せざる」，不是「しざる」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "不得不",
          "prompt": "“只能接受决定”。",
          "choices": [
            "決定を受け入れざるを得ない。",
            "決定を受け入れるべからず。",
            "決定を受け入れわけだ。",
            "決定を受け入れそうだ。"
          ],
          "answer": "決定を受け入れざるを得ない。",
          "note": "无可选择。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "決定を受け入れざるを得ない。"
        },
        {
          "type": "cloze",
          "meta": "被迫",
          "prompt": "补成“计划被迫变更”。",
          "choices": [
            "変更を余儀なくされた",
            "変更するべからず",
            "変更したわけだ",
            "変更するはずだ"
          ],
          "answer": "変更を余儀なくされた",
          "note": "余儀なくされる表示被迫。",
          "sentenceBefore": "計画",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>計画<rt>けいかく</rt></ruby>",
          "rubyAfter": "。",
          "answerRuby": "<ruby>変更<rt>へんこう</rt></ruby>を余儀なくされた",
          "translationHint": "计划被迫变更。",
          "audio": "計画変更を余儀なくされた。"
        },
        {
          "type": "choice",
          "meta": "禁止",
          "prompt": "“禁止进入此处”。",
          "choices": [
            "ここに立ち入るべからず。",
            "ここに立ち入らざるを得ない。",
            "ここに立ち入るわけだ。",
            "ここに立ち入りそうだ。"
          ],
          "answer": "ここに立ち入るべからず。",
          "note": "べからず是书面禁止。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "ここに立ち入るべからず。"
        },
        {
          "type": "star_order",
          "meta": "排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "note": "排除其他选择后只能接受决定。",
          "prefix": "事情を考えれば、",
          "suffix": "",
          "rubyPrefix": "事情を考えれば、",
          "rubySuffix": "",
          "tokens": [
            "受け入れ",
            "今回の",
            "ざるを得ない。",
            "決定を"
          ],
          "answerOrder": [
            "今回の",
            "決定を",
            "受け入れ",
            "ざるを得ない。"
          ],
          "starIndex": 1,
          "audio": "事情を考えれば、今回の決定を受け入れざるを得ない。"
        }
      ]
    },
    {
      "id": "g-18",
      "number": "26",
      "stage": "stage2",
      "level": "N1",
      "glyph": "極まりない",
      "title": "极限情感表达",
      "subtitle": "「極まりない」推到极端，「てやまない」持续愿望，「に堪えない」感激遗憾，「禁じ得ない」无法抑制。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "危険",
          "kana": "きけん",
          "rubyHtml": "<ruby>危険<rt>きけん</rt></ruby>",
          "meaning": "危险",
          "morae": [
            "き",
            "け",
            "ん"
          ],
          "pitch": 1,
          "bridge": "危险联想"
        },
        {
          "kanji": "残念",
          "kana": "ざんねん",
          "rubyHtml": "<ruby>残念<rt>ざんねん</rt></ruby>",
          "meaning": "遗憾",
          "morae": [
            "ざ",
            "ん",
            "ね",
            "ん"
          ],
          "pitch": 1,
          "bridge": "遗憾联想"
        },
        {
          "kanji": "期待",
          "kana": "きたい",
          "rubyHtml": "<ruby>期待<rt>きたい</rt></ruby>",
          "meaning": "期待",
          "morae": [
            "き",
            "た",
            "い"
          ],
          "pitch": 1,
          "bridge": "期待联想"
        },
        {
          "kanji": "感謝",
          "kana": "かんしゃ",
          "rubyHtml": "<ruby>感謝<rt>かんしゃ</rt></ruby>",
          "meaning": "感谢",
          "morae": [
            "か",
            "ん",
            "し",
            "ゃ"
          ],
          "pitch": 1,
          "bridge": "感谢联想"
        },
        {
          "kanji": "批判",
          "kana": "ひはん",
          "rubyHtml": "<ruby>批判<rt>ひはん</rt></ruby>",
          "meaning": "批判",
          "morae": [
            "ひ",
            "は",
            "ん"
          ],
          "pitch": 0,
          "bridge": "批判联想"
        },
        {
          "kanji": "成功",
          "kana": "せいこう",
          "rubyHtml": "<ruby>成功<rt>せいこう</rt></ruby>",
          "meaning": "成功",
          "morae": [
            "せ",
            "い",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "成功联想"
        }
      ],
      "lecture": {
        "coreIdea": "四个表达都在拉高情绪，但方向不同：极端性质、持续愿望、不胜感激、情绪失控。",
        "englishAnalog": "英语 “extremely dangerous / hope endlessly / cannot express enough gratitude / cannot help criticizing” 对应四种句型。",
        "formula": "な形容词词干＋極まりない；动词て形＋やまない；名词＋に堪えない；名词＋を禁じ得ない。",
        "contrasts": [
          {
            "form": "危険極まりない",
            "sense": "极其危险",
            "sample": "危険極まりない行為だ。"
          },
          {
            "form": "期待してやまない",
            "sense": "持续期待",
            "sample": "成功を期待してやまない。"
          },
          {
            "form": "感謝に堪えない",
            "sense": "不胜感激",
            "sample": "ご支援に感謝に堪えない。"
          },
          {
            "form": "批判を禁じ得ない",
            "sense": "不禁批判",
            "sample": "その対応に批判を禁じ得ない。"
          }
        ],
        "examples": [
          {
            "jp": "危険極まりない行為だ。",
            "rubyHtml": "<ruby>危険<rt>きけん</rt></ruby>極まりない<ruby>行為<rt>こうい</rt></ruby>だ。",
            "highlight": "極まりない",
            "zh": "是极其危险的行为。"
          },
          {
            "jp": "成功を期待してやまない。",
            "rubyHtml": "<ruby>成功<rt>せいこう</rt></ruby>を<ruby>期待<rt>きたい</rt></ruby>してやまない。",
            "highlight": "てやまない",
            "zh": "衷心期待成功。"
          },
          {
            "jp": "ご支援に感謝に堪えない。",
            "rubyHtml": "ご<ruby>支援<rt>しえん</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>に堪えない。",
            "highlight": "に堪えない",
            "zh": "对支持不胜感激。"
          }
        ],
        "tip": "「極まりない」接な形容词词干，不接「な」；「感謝に堪えない」是固定感激表达。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "极限",
          "prompt": "“极其危险的行为”。",
          "choices": [
            "危険極まりない行為だ。",
            "危険てやまない行為だ。",
            "危険に堪えない行為だ。",
            "危険を禁じ得ない行為だ。"
          ],
          "answer": "危険極まりない行為だ。",
          "note": "词干接極まりない。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "危険極まりない行為だ。"
        },
        {
          "type": "cloze",
          "meta": "愿望",
          "prompt": "补成“衷心期待成功”。",
          "choices": [
            "期待してやまない",
            "期待極まりない",
            "期待に堪えない",
            "期待を禁じ得ない"
          ],
          "answer": "期待してやまない",
          "note": "てやまない表示持续愿望。",
          "sentenceBefore": "成功を",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>成功<rt>せいこう</rt></ruby>を",
          "rubyAfter": "。",
          "answerRuby": "<ruby>期待<rt>きたい</rt></ruby>してやまない",
          "translationHint": "衷心期待成功。",
          "audio": "成功を期待してやまない。"
        },
        {
          "type": "choice",
          "meta": "感激",
          "prompt": "“对支持不胜感激”。",
          "choices": [
            "ご支援に感謝に堪えない。",
            "ご支援を感謝極まりない。",
            "ご支援に感謝してやまない。",
            "ご支援を感謝を禁じ得ない。"
          ],
          "answer": "ご支援に感謝に堪えない。",
          "note": "に堪えない常用于感激。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "ご支援に感謝に堪えない。"
        },
        {
          "type": "choice",
          "meta": "抑制",
          "prompt": "“不禁批判这种应对”。",
          "choices": [
            "その対応に批判を禁じ得ない。",
            "その対応に批判極まりない。",
            "その対応を批判に堪えない。",
            "その対応を批判てやまない。"
          ],
          "answer": "その対応に批判を禁じ得ない。",
          "note": "禁じ得ない表示无法抑制。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "その対応に批判を禁じ得ない。"
        }
      ]
    },
    {
      "id": "g-19",
      "number": "27",
      "stage": "stage2",
      "level": "N1",
      "glyph": "いかんにかかわらず",
      "title": "书面条件与起点",
      "subtitle": "「いかんにかかわらず」不论结果，「ともなると」一到阶段，「をもって」划界，「を皮切りに」标记开端。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "結果",
          "kana": "けっか",
          "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>",
          "meaning": "结果",
          "morae": [
            "け",
            "っ",
            "か"
          ],
          "pitch": 0,
          "bridge": "结果联想"
        },
        {
          "kanji": "年齢",
          "kana": "ねんれい",
          "rubyHtml": "<ruby>年齢<rt>ねんれい</rt></ruby>",
          "meaning": "年龄",
          "morae": [
            "ね",
            "ん",
            "れ",
            "い"
          ],
          "pitch": 0,
          "bridge": "年龄联想"
        },
        {
          "kanji": "成人",
          "kana": "せいじん",
          "rubyHtml": "<ruby>成人<rt>せいじん</rt></ruby>",
          "meaning": "成人",
          "morae": [
            "せ",
            "い",
            "じ",
            "ん"
          ],
          "pitch": 1,
          "bridge": "成人联想"
        },
        {
          "kanji": "本日",
          "kana": "ほんじつ",
          "rubyHtml": "<ruby>本日<rt>ほんじつ</rt></ruby>",
          "meaning": "今天",
          "morae": [
            "ほ",
            "ん",
            "じ",
            "つ"
          ],
          "pitch": 0,
          "bridge": "今天联想"
        },
        {
          "kanji": "開始",
          "kana": "かいし",
          "rubyHtml": "<ruby>開始<rt>かいし</rt></ruby>",
          "meaning": "开始",
          "morae": [
            "か",
            "い",
            "し"
          ],
          "pitch": 1,
          "bridge": "开始联想"
        },
        {
          "kanji": "試行",
          "kana": "しこう",
          "rubyHtml": "<ruby>試行<rt>しこう</rt></ruby>",
          "meaning": "试行",
          "morae": [
            "し",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "试行联想"
        }
      ],
      "lecture": {
        "coreIdea": "这组句型都是公文路标：条件是否影响、阶段切换、时间界限、改革起点，一眼标清逻辑。",
        "englishAnalog": "英语 “regardless of outcome / once an adult / as of today / starting with” 对应四个书面表达。",
        "formula": "名词＋のいかんにかかわらず；名词／辞书形＋ともなると；名词＋をもって；名词＋を皮切りに。",
        "contrasts": [
          {
            "form": "結果のいかんにかかわらず",
            "sense": "不论结果",
            "sample": "結果のいかんにかかわらず、続ける。"
          },
          {
            "form": "成人ともなると",
            "sense": "一到阶段",
            "sample": "成人ともなると、責任が増える。"
          },
          {
            "form": "本日をもって",
            "sense": "以今天为界",
            "sample": "本日をもって終了する。"
          },
          {
            "form": "試行を皮切りに",
            "sense": "以试行为开端",
            "sample": "試行を皮切りに全国へ広げる。"
          }
        ],
        "examples": [
          {
            "jp": "結果のいかんにかかわらず、続ける。",
            "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>のいかんにかかわらず、<ruby>続<rt>つづ</rt></ruby>ける。",
            "highlight": "いかんにかかわらず",
            "zh": "不论结果如何都继续。"
          },
          {
            "jp": "成人ともなると、責任が増える。",
            "rubyHtml": "<ruby>成人<rt>せいじん</rt></ruby>ともなると、<ruby>責任<rt>せきにん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>える。",
            "highlight": "ともなると",
            "zh": "一到成年责任就增加。"
          },
          {
            "jp": "本日をもって終了する。",
            "rubyHtml": "<ruby>本日<rt>ほんじつ</rt></ruby>をもって<ruby>終了<rt>しゅうりょう</rt></ruby>する。",
            "highlight": "をもって",
            "zh": "以今天为终止日。"
          }
        ],
        "tip": "「いかん」前面通常接名词「の」，不要把动词直接接成「行くいかん」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "不论",
          "prompt": "“不论结果如何都继续”。",
          "choices": [
            "結果のいかんにかかわらず、続ける。",
            "結果ともなると、続ける。",
            "結果を皮切りに、続ける。",
            "結果をもって、続ける。"
          ],
          "answer": "結果のいかんにかかわらず、続ける。",
          "note": "条件不影响后项。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "結果のいかんにかかわらず、続ける。"
        },
        {
          "type": "cloze",
          "meta": "阶段",
          "prompt": "补成“一到成年责任增加”。",
          "choices": [
            "ともなると",
            "をもって",
            "を皮切りに",
            "のいかんにかかわらず"
          ],
          "answer": "ともなると",
          "note": "ともなると表示阶段变化。",
          "sentenceBefore": "成人",
          "sentenceAfter": "、責任が増える。",
          "rubyBefore": "<ruby>成人<rt>せいじん</rt></ruby>",
          "rubyAfter": "、<ruby>責任<rt>せきにん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>える。",
          "answerRuby": "ともなると",
          "translationHint": "一到成年责任增加。",
          "audio": "成人ともなると、責任が増える。"
        },
        {
          "type": "choice",
          "meta": "界限",
          "prompt": "“以今天为终止点”。",
          "choices": [
            "本日をもって終了する。",
            "本日を皮切りに終了する。",
            "本日ともなると終了する。",
            "本日のいかんに終了する。"
          ],
          "answer": "本日をもって終了する。",
          "note": "をもって表示界限。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "本日をもって終了する。"
        },
        {
          "type": "star_order",
          "meta": "起点",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "note": "制度从试点逐步扩展全国。",
          "prefix": "制度は",
          "suffix": "拡大する。",
          "rubyPrefix": "制度は",
          "rubySuffix": "拡大する。",
          "tokens": [
            "段階的に",
            "全国へ",
            "を皮切りに",
            "一部地域での試行"
          ],
          "answerOrder": [
            "一部地域での試行",
            "を皮切りに",
            "段階的に",
            "全国へ"
          ],
          "starIndex": 1,
          "audio": "制度は一部地域での試行を皮切りに段階的に全国へ拡大する。"
        }
      ]
    },
    {
      "id": "g-20",
      "number": "28",
      "stage": "stage2",
      "level": "N1",
      "glyph": "にとどまらず",
      "title": "范围扩展与反转",
      "subtitle": "「にとどまらず」扩大范围，「はおろか」连最低期待都没满足，「どころか」反转预期，「にほかならない」断定本质。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "国内",
          "kana": "こくない",
          "rubyHtml": "<ruby>国内<rt>こくない</rt></ruby>",
          "meaning": "国内",
          "morae": [
            "こ",
            "く",
            "な",
            "い"
          ],
          "pitch": 0,
          "bridge": "国内联想"
        },
        {
          "kanji": "海外",
          "kana": "かいがい",
          "rubyHtml": "<ruby>海外<rt>かいがい</rt></ruby>",
          "meaning": "海外",
          "morae": [
            "か",
            "い",
            "が",
            "い"
          ],
          "pitch": 1,
          "bridge": "海外联想"
        },
        {
          "kanji": "説明",
          "kana": "せつめい",
          "rubyHtml": "<ruby>説明<rt>せつめい</rt></ruby>",
          "meaning": "说明",
          "morae": [
            "せ",
            "つ",
            "め",
            "い"
          ],
          "pitch": 0,
          "bridge": "说明联想"
        },
        {
          "kanji": "謝罪",
          "kana": "しゃざい",
          "rubyHtml": "<ruby>謝罪<rt>しゃざい</rt></ruby>",
          "meaning": "道歉",
          "morae": [
            "し",
            "ゃ",
            "ざ",
            "い"
          ],
          "pitch": 1,
          "bridge": "道歉联想"
        },
        {
          "kanji": "改善",
          "kana": "かいぜん",
          "rubyHtml": "<ruby>改善<rt>かいぜん</rt></ruby>",
          "meaning": "改善",
          "morae": [
            "か",
            "い",
            "ぜ",
            "ん"
          ],
          "pitch": 0,
          "bridge": "改善联想"
        },
        {
          "kanji": "原因",
          "kana": "げんいん",
          "rubyHtml": "<ruby>原因<rt>げんいん</rt></ruby>",
          "meaning": "原因",
          "morae": [
            "げ",
            "ん",
            "い",
            "ん"
          ],
          "pitch": 1,
          "bridge": "原因联想"
        }
      ],
      "lecture": {
        "coreIdea": "先判断是在往外扩、连最低线都没做到、结果反而相反，还是在下定论。四个表达各有任务。",
        "englishAnalog": "英语 “not limited to / let alone / far from, actually / nothing but” 对应「にとどまらず／はおろか／どころか／にほかならない」。",
        "formula": "名词＋にとどまらず；名词＋はおろか；普通形＋どころか；名词＋にほかならない。",
        "contrasts": [
          {
            "form": "国内にとどまらず",
            "sense": "范围扩大",
            "sample": "国内にとどまらず、海外へ広がった。"
          },
          {
            "form": "説明はおろか",
            "sense": "连说明都没有",
            "sample": "説明はおろか、謝罪もない。"
          },
          {
            "form": "成功どころか失敗した",
            "sense": "结果反转",
            "sample": "成功どころか、失敗した。"
          },
          {
            "form": "努力の結果にほかならない",
            "sense": "断定本质",
            "sample": "努力の結果にほかならない。"
          }
        ],
        "examples": [
          {
            "jp": "国内にとどまらず、海外へ広がった。",
            "rubyHtml": "<ruby>国内<rt>こくない</rt></ruby>にとどまらず、<ruby>海外<rt>かいがい</rt></ruby>へ<ruby>広<rt>ひろ</rt></ruby>がった。",
            "highlight": "にとどまらず",
            "zh": "不止国内，还扩展到海外。"
          },
          {
            "jp": "説明はおろか、謝罪もない。",
            "rubyHtml": "<ruby>説明<rt>せつめい</rt></ruby>はおろか、<ruby>謝罪<rt>しゃざい</rt></ruby>もない。",
            "highlight": "はおろか",
            "zh": "连说明都没有，更别提道歉。"
          },
          {
            "jp": "成功どころか、失敗した。",
            "rubyHtml": "<ruby>成功<rt>せいこう</rt></ruby>どころか、<ruby>失敗<rt>しっぱい</rt></ruby>した。",
            "highlight": "どころか",
            "zh": "别说成功，反而失败了。"
          }
        ],
        "tip": "「どころか」后项常是更出乎意料的事实，不是单纯“不止”。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "扩展",
          "prompt": "“不止国内，还扩展到海外”。",
          "choices": [
            "国内にとどまらず、海外へ広がった。",
            "国内はおろか、海外へ広がった。",
            "国内どころか、海外へ広がった。",
            "国内にほかならず、海外へ広がった。"
          ],
          "answer": "国内にとどまらず、海外へ広がった。",
          "note": "范围扩展用にとどまらず。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "国内にとどまらず、海外へ広がった。"
        },
        {
          "type": "cloze",
          "meta": "最低线",
          "prompt": "补成“连说明都没有，更别提道歉”。",
          "choices": [
            "説明はおろか、謝罪もない",
            "説明にとどまらず、謝罪もない",
            "説明にほかならず、謝罪もない",
            "説明ともなると、謝罪もない"
          ],
          "answer": "説明はおろか、謝罪もない",
          "note": "はおろか强调最低期待未满足。",
          "sentenceBefore": "会社は",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>会社<rt>かいしゃ</rt></ruby>は",
          "rubyAfter": "。",
          "answerRuby": "<ruby>説明<rt>せつめい</rt></ruby>はおろか、<ruby>謝罪<rt>しゃざい</rt></ruby>もない",
          "translationHint": "连说明都没有，更别提道歉。",
          "audio": "会社は説明はおろか、謝罪もない。"
        },
        {
          "type": "choice",
          "meta": "反转",
          "prompt": "“别说成功，反而失败了”。",
          "choices": [
            "成功どころか、失敗した。",
            "成功にとどまらず、失敗した。",
            "成功はおろか、失敗した。",
            "成功にほかならず、失敗した。"
          ],
          "answer": "成功どころか、失敗した。",
          "note": "どころか表示反转。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "成功どころか、失敗した。"
        },
        {
          "type": "choice",
          "meta": "断定",
          "prompt": "“正是努力的结果”。",
          "choices": [
            "努力の結果にほかならない。",
            "努力の結果にとどまらない。",
            "努力の結果はおろか。",
            "努力の結果どころか。"
          ],
          "answer": "努力の結果にほかならない。",
          "note": "にほかならない表示断定。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "努力の結果にほかならない。"
        }
      ]
    },
    {
      "id": "g-21",
      "number": "29",
      "stage": "stage2",
      "level": "N1",
      "glyph": "复合动词",
      "title": "复合动词与副词画面",
      "subtitle": "复合动词压缩动作方向和结果，副词补上程度和推进方式。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "見直す",
          "kana": "みなおす",
          "rubyHtml": "<ruby>見直す<rt>みなおす</rt></ruby>",
          "meaning": "重新审视",
          "morae": [
            "み",
            "な",
            "お",
            "す"
          ],
          "pitch": 0,
          "bridge": "重新审视联想"
        },
        {
          "kanji": "取り組む",
          "kana": "とりくむ",
          "rubyHtml": "<ruby>取り組む<rt>とりくむ</rt></ruby>",
          "meaning": "着手应对",
          "morae": [
            "と",
            "り",
            "く",
            "む"
          ],
          "pitch": 0,
          "bridge": "着手应对联想"
        },
        {
          "kanji": "深く",
          "kana": "ふかく",
          "rubyHtml": "<ruby>深く<rt>ふかく</rt></ruby>",
          "meaning": "深入地",
          "morae": [
            "ふ",
            "か",
            "く"
          ],
          "pitch": 2,
          "bridge": "深入地联想"
        },
        {
          "kanji": "着実に",
          "kana": "ちゃくじつに",
          "rubyHtml": "<ruby>着実に<rt>ちゃくじつに</rt></ruby>",
          "meaning": "稳步地",
          "morae": [
            "ち",
            "ゃ",
            "く",
            "じ",
            "つ",
            "に"
          ],
          "pitch": 0,
          "bridge": "稳步地联想"
        },
        {
          "kanji": "課題",
          "kana": "かだい",
          "rubyHtml": "<ruby>課題<rt>かだい</rt></ruby>",
          "meaning": "课题",
          "morae": [
            "か",
            "だ",
            "い"
          ],
          "pitch": 1,
          "bridge": "课题联想"
        },
        {
          "kanji": "制度",
          "kana": "せいど",
          "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>",
          "meaning": "制度",
          "morae": [
            "せ",
            "い",
            "ど"
          ],
          "pitch": 1,
          "bridge": "制度联想"
        }
      ],
      "lecture": {
        "coreIdea": "后半段常决定复合动词的画面：見直す是重新看，取り組む是扑上去处理；副词调节投入程度和节奏。",
        "englishAnalog": "英语 “re-view / tackle / steadily improve” 需要多个词，日语常用复合动词加副词。",
        "formula": "名词＋を＋見直す；名词＋に＋取り組む；副词＋动词。复合动词按整体词义记忆。",
        "contrasts": [
          {
            "form": "制度を見直す",
            "sense": "重新审视并修订",
            "sample": "制度を見直す。"
          },
          {
            "form": "課題に取り組む",
            "sense": "着手应对",
            "sample": "課題に取り組む。"
          },
          {
            "form": "課題に深く取り組む",
            "sense": "强调投入程度",
            "sample": "課題に深く取り組む。"
          },
          {
            "form": "着実に進める",
            "sense": "稳步推进",
            "sample": "着実に改善を進める。"
          }
        ],
        "examples": [
          {
            "jp": "制度を見直す。",
            "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>を<ruby>見直<rt>みなお</rt></ruby>す。",
            "highlight": "見直す",
            "zh": "重新审视制度。"
          },
          {
            "jp": "課題に取り組む。",
            "rubyHtml": "<ruby>課題<rt>かだい</rt></ruby>に<ruby>取<rt>と</rt></ruby>り<ruby>組<rt>く</rt></ruby>む。",
            "highlight": "取り組む",
            "zh": "着手应对课题。"
          },
          {
            "jp": "着実に改善を進める。",
            "rubyHtml": "<ruby>着実<rt>ちゃくじつ</rt></ruby>に<ruby>改善<rt>かいぜん</rt></ruby>を<ruby>進<rt>すす</rt></ruby>める。",
            "highlight": "着実に",
            "zh": "稳步推进改善。"
          }
        ],
        "tip": "「取り組む」对象用「に」，不要照搬普通他动词的「を」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "复合动词",
          "prompt": "“重新审视制度”。",
          "choices": [
            "制度を見直す。",
            "制度に取り組む。",
            "制度を深くする。",
            "制度を着実する。"
          ],
          "answer": "制度を見直す。",
          "note": "見直す含重新查看与修订。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "制度を見直す。"
        },
        {
          "type": "cloze",
          "meta": "搭配",
          "prompt": "补成“着手应对课题”。",
          "choices": [
            "取り組む",
            "見直す",
            "深くする",
            "着実する"
          ],
          "answer": "取り組む",
          "note": "取り組む与「に」搭配。",
          "sentenceBefore": "課題に",
          "sentenceAfter": "。",
          "rubyBefore": "<ruby>課題<rt>かだい</rt></ruby>に",
          "rubyAfter": "。",
          "answerRuby": "<ruby>取<rt>と</rt></ruby>り<ruby>組<rt>く</rt></ruby>む",
          "translationHint": "着手应对课题。",
          "audio": "課題に取り組む。"
        },
        {
          "type": "choice",
          "meta": "副词",
          "prompt": "“稳步推进改善”。",
          "choices": [
            "着実に改善を進める。",
            "深く改善を進める。",
            "改善に着実を進める。",
            "改善を見直しに進める。"
          ],
          "answer": "着実に改善を進める。",
          "note": "着実に强调稳定可靠。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "着実に改善を進める。"
        },
        {
          "type": "choice",
          "meta": "程度",
          "prompt": "“深入应对课题”。",
          "choices": [
            "課題に深く取り組む。",
            "課題を深く取り組む。",
            "課題に着実を取り組む。",
            "課題が深く見直す。"
          ],
          "answer": "課題に深く取り組む。",
          "note": "深く修饰投入程度。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "課題に深く取り組む。"
        }
      ]
    },
    {
      "id": "g-22",
      "number": "30",
      "stage": "stage2",
      "level": "N1",
      "glyph": "長文",
      "title": "社论长句主干解剖",
      "subtitle": "先锁句末谓语，再拆条件、定语、让步和对象，复原作者主张。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "持続可能性",
          "kana": "じぞくかのうせい",
          "rubyHtml": "<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>",
          "meaning": "可持续性",
          "morae": [
            "じ",
            "ぞ",
            "く",
            "か",
            "の",
            "う",
            "せ",
            "い"
          ],
          "pitch": 0,
          "bridge": "可持续性联想"
        },
        {
          "kanji": "制度",
          "kana": "せいど",
          "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>",
          "meaning": "制度",
          "morae": [
            "せ",
            "い",
            "ど"
          ],
          "pitch": 1,
          "bridge": "制度联想"
        },
        {
          "kanji": "将来世代",
          "kana": "しょうらいせだい",
          "rubyHtml": "<ruby>将来世代<rt>しょうらいせだい</rt></ruby>",
          "meaning": "未来世代",
          "morae": [
            "し",
            "ょ",
            "う",
            "ら",
            "い",
            "せ",
            "だ",
            "い"
          ],
          "pitch": 0,
          "bridge": "未来世代联想"
        },
        {
          "kanji": "負担",
          "kana": "ふたん",
          "rubyHtml": "<ruby>負担<rt>ふたん</rt></ruby>",
          "meaning": "负担",
          "morae": [
            "ふ",
            "た",
            "ん"
          ],
          "pitch": 0,
          "bridge": "负担联想"
        },
        {
          "kanji": "見直し",
          "kana": "みなおし",
          "rubyHtml": "<ruby>見直し<rt>みなおし</rt></ruby>",
          "meaning": "重新审视",
          "morae": [
            "み",
            "な",
            "お",
            "し"
          ],
          "pitch": 0,
          "bridge": "重新审视联想"
        },
        {
          "kanji": "現場",
          "kana": "げんば",
          "rubyHtml": "<ruby>現場<rt>げんば</rt></ruby>",
          "meaning": "现场",
          "morae": [
            "げ",
            "ん",
            "ば"
          ],
          "pitch": 0,
          "bridge": "现场联想"
        }
      ],
      "lecture": {
        "coreIdea": "长句像洋葱，最外层是条件和修饰，中心藏在句末。先问“谁对什么做了什么”，再把前面的块挂回去。",
        "englishAnalog": "英语长句也先找主句谓语，再处理 which/when/although 从句；日语更要警惕谓语拖到最后。",
        "formula": "动词辞书形＋には，结论；名词の＋名词；动词た形＋名词作定语；名词を＋动词；句末必要だ／なければならない决定主张。",
        "contrasts": [
          {
            "form": "高めるには、〜必要だ",
            "sense": "目标条件→必要措施",
            "sample": "制度の持続可能性を高めるには、見直しが必要だ。"
          },
          {
            "form": "〜を反映した見直し",
            "sense": "过去式定语",
            "sample": "現場の声を反映した見直し。"
          },
          {
            "form": "〜なければならない",
            "sense": "强制义务",
            "sample": "見直しを重ねていかなければならない。"
          }
        ],
        "examples": [
          {
            "jp": "制度の持続可能性を高めるには、見直しが必要だ。",
            "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>の<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>を<ruby>高<rt>たか</rt></ruby>めるには、<ruby>見直<rt>みなお</rt></ruby>しが<ruby>必要<rt>ひつよう</rt></ruby>だ。",
            "highlight": "高めるには … 必要だ",
            "zh": "要提高制度可持续性，就需要重新审视。"
          },
          {
            "jp": "将来世代の負担まで見据える。",
            "rubyHtml": "<ruby>将来世代<rt>しょうらいせだい</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>まで<ruby>見据<rt>みす</rt></ruby>える。",
            "highlight": "まで見据える",
            "zh": "连未来世代的负担也要预见。"
          },
          {
            "jp": "現場の声を反映した見直しを重ねる。",
            "rubyHtml": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>を<ruby>反映<rt>はんえい</rt></ruby>した<ruby>見直<rt>みなお</rt></ruby>しを<ruby>重<rt>かさ</rt></ruby>ねる。",
            "highlight": "反映した … 重ねる",
            "zh": "不断进行反映现场声音的修订。"
          }
        ],
        "tip": "读长句先圈最后一个谓语，再回头确认「が／を」关系。"
      },
      "questions": [
        {
          "type": "dissect",
          "meta": "解剖①",
          "prompt": "找出条件与结论。",
          "choices": [
            "要提高可持续性就需要修订",
            "制度已经成功",
            "只要增加负担",
            "作者反对修订"
          ],
          "answer": "要提高可持续性就需要修订",
          "note": "句末必要だ锁定结论。",
          "audio": "制度全体の持続可能性を長期的に高めるには、継続的な見直しが必要だ。",
          "segments": [
            {
              "text": "制度全体の持続可能性を長期的に高めるには、",
              "ruby": "<ruby>制度全体<rt>せいどぜんたい</rt></ruby>の<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>を<ruby>長期的<rt>ちょうきてき</rt></ruby>に<ruby>高<rt>たか</rt></ruby>めるには、",
              "role": "cause",
              "tag": "目标条件"
            },
            {
              "text": "継続的な見直しが",
              "ruby": "<ruby>継続的<rt>けいぞくてき</rt></ruby>な<ruby>見直<rt>みなお</rt></ruby>しが",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "必要だ。",
              "ruby": "<ruby>必要<rt>ひつよう</rt></ruby>だ。",
              "role": "core",
              "tag": "结论"
            }
          ]
        },
        {
          "type": "dissect",
          "meta": "解剖②",
          "prompt": "剥离未来视角修饰。",
          "choices": [
            "持续修订并考虑未来负担",
            "只关注眼前",
            "拒绝修订",
            "未来没有负担"
          ],
          "answer": "持续修订并考虑未来负担",
          "note": "まで延伸视野。",
          "audio": "将来世代が負担を背負わされる可能性まで見据え、見直しを重ねる。",
          "segments": [
            {
              "text": "将来世代が負担を背負わされる可能性まで見据え、",
              "ruby": "<ruby>将来世代<rt>しょうらいせだい</rt></ruby>が<ruby>負担<rt>ふたん</rt></ruby>を<ruby>背負<rt>せお</rt></ruby>わされる<ruby>可能性<rt>かのうせい</rt></ruby>まで<ruby>見据<rt>みす</rt></ruby>え、",
              "role": "modifier",
              "tag": "前瞻修饰"
            },
            {
              "text": "見直しを",
              "ruby": "<ruby>見直<rt>みなお</rt></ruby>しを",
              "role": "object",
              "tag": "对象"
            },
            {
              "text": "重ねる。",
              "ruby": "<ruby>重<rt>かさ</rt></ruby>ねる。",
              "role": "core",
              "tag": "核心动作"
            }
          ]
        },
        {
          "type": "dissect",
          "meta": "解剖③",
          "prompt": "判断作者最终要求。",
          "choices": [
            "必须持续修订",
            "可以停止修订",
            "只需宣传成果",
            "现场声音无关"
          ],
          "answer": "必须持续修订",
          "note": "否定义务决定态度。",
          "audio": "現場の声を反映した見直しを不断に重ねていかなければならない。",
          "segments": [
            {
              "text": "現場の声を反映した",
              "ruby": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>を<ruby>反映<rt>はんえい</rt></ruby>した",
              "role": "modifier",
              "tag": "定语"
            },
            {
              "text": "見直しを",
              "ruby": "<ruby>見直<rt>みなお</rt></ruby>しを",
              "role": "object",
              "tag": "对象"
            },
            {
              "text": "不断に重ねていかなければならない。",
              "ruby": "<ruby>不断<rt>ふだん</rt></ruby>に<ruby>重<rt>かさ</rt></ruby>ねていかなければならない。",
              "role": "core",
              "tag": "义务结论"
            }
          ]
        },
        {
          "type": "choice",
          "meta": "阅读顺序",
          "prompt": "长句阅读第一步。",
          "choices": [
            "句末谓语和结论",
            "所有汉字音读",
            "第一个名词",
            "标点数量"
          ],
          "answer": "句末谓语和结论",
          "note": "先锁主干。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "句末谓语和结论"
        }
      ]
    },
    {
      "id": "g-23",
      "number": "31",
      "stage": "stage2",
      "level": "N1",
      "glyph": "逆接真态度",
      "title": "抓逆接后的作者判断",
      "subtitle": "「ものの」「にもかかわらず」后的谓语通常承载作者真正评价。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "数字",
          "kana": "すうじ",
          "rubyHtml": "<ruby>数字<rt>すうじ</rt></ruby>",
          "meaning": "数字",
          "morae": [
            "す",
            "う",
            "じ"
          ],
          "pitch": 0,
          "bridge": "数字联想"
        },
        {
          "kanji": "成果",
          "kana": "せいか",
          "rubyHtml": "<ruby>成果<rt>せいか</rt></ruby>",
          "meaning": "成果",
          "morae": [
            "せ",
            "い",
            "か"
          ],
          "pitch": 0,
          "bridge": "成果联想"
        },
        {
          "kanji": "実感",
          "kana": "じっかん",
          "rubyHtml": "<ruby>実感<rt>じっかん</rt></ruby>",
          "meaning": "实际感受",
          "morae": [
            "じ",
            "っ",
            "か",
            "ん"
          ],
          "pitch": 0,
          "bridge": "实际感受联想"
        },
        {
          "kanji": "社会",
          "kana": "しゃかい",
          "rubyHtml": "<ruby>社会<rt>しゃかい</rt></ruby>",
          "meaning": "社会",
          "morae": [
            "し",
            "ゃ",
            "か",
            "い"
          ],
          "pitch": 0,
          "bridge": "社会联想"
        },
        {
          "kanji": "温度",
          "kana": "おんど",
          "rubyHtml": "<ruby>温度<rt>おんど</rt></ruby>",
          "meaning": "温度/氛围",
          "morae": [
            "お",
            "ん",
            "ど"
          ],
          "pitch": 0,
          "bridge": "温度/氛围联想"
        },
        {
          "kanji": "対話",
          "kana": "たいわ",
          "rubyHtml": "<ruby>対話<rt>たいわ</rt></ruby>",
          "meaning": "对话",
          "morae": [
            "た",
            "い",
            "わ"
          ],
          "pitch": 0,
          "bridge": "对话联想"
        }
      ],
      "lecture": {
        "coreIdea": "逆接前半是在让步，后半才是作者落锤。看到「ものの」「にもかかわらず」，立刻跳到后面的主语和句末评价。",
        "englishAnalog": "英语 “although A, B” 通常把 B 当主信息，日语社论也把逆接后的判断放在论证落点。",
        "formula": "普通形＋ものの；普通形＋にもかかわらず；名词＋ではなく＋名词／句子；逆接后接核心谓语。",
        "contrasts": [
          {
            "form": "増えたものの",
            "sense": "承认前项后转折",
            "sample": "数字は増えたものの、実感は薄い。"
          },
          {
            "form": "示したにもかかわらず",
            "sense": "尽管前项仍有后项",
            "sample": "成果を示したにもかかわらず、問題は残る。"
          },
          {
            "form": "AではなくB",
            "sense": "否定前项提出真判断",
            "sample": "対話は単なる美辞ではなく、社会を支える。"
          }
        ],
        "examples": [
          {
            "jp": "数字は増えたものの、実感は薄い。",
            "rubyHtml": "<ruby>数字<rt>すうじ</rt></ruby>は<ruby>増<rt>ふ</rt></ruby>えたものの、<ruby>実感<rt>じっかん</rt></ruby>は<ruby>薄<rt>うす</rt></ruby>い。",
            "highlight": "ものの",
            "zh": "虽然数字增加了，但实际感受很弱。"
          },
          {
            "jp": "成果を示したにもかかわらず、問題は残る。",
            "rubyHtml": "<ruby>成果<rt>せいか</rt></ruby>を<ruby>示<rt>しめ</rt></ruby>したにもかかわらず、<ruby>問題<rt>もんだい</rt></ruby>は<ruby>残<rt>のこ</rt></ruby>る。",
            "highlight": "にもかかわらず",
            "zh": "尽管展示了成果，问题仍存在。"
          },
          {
            "jp": "対話は単なる美辞ではなく、社会を支える。",
            "rubyHtml": "<ruby>対話<rt>たいわ</rt></ruby>は<ruby>単<rt>たん</rt></ruby>なる<ruby>美辞<rt>びじ</rt></ruby>ではなく、<ruby>社会<rt>しゃかい</rt></ruby>を<ruby>支<rt>ささ</rt></ruby>える。",
            "highlight": "ではなく",
            "zh": "对话不是华丽辞藻，而是支撑社会。"
          }
        ],
        "tip": "逆接前面的数字和成果常是铺垫，答题优先圈逆接后的谓语。"
      },
      "questions": [
        {
          "type": "dissect",
          "meta": "解剖①",
          "prompt": "找出逆接后的真话。",
          "choices": [
            "实际感受很弱",
            "数字没有增加",
            "实际感受很强",
            "作者只赞美数字"
          ],
          "answer": "实际感受很弱",
          "note": "后句是落点。",
          "audio": "政策の数字は増えたものの、現場の生活者の実感はなお薄いままだ。",
          "segments": [
            {
              "text": "政策の数字は増えたものの、",
              "ruby": "<ruby>政策<rt>せいさく</rt></ruby>の<ruby>数字<rt>すうじ</rt></ruby>は<ruby>増<rt>ふ</rt></ruby>えたものの、",
              "role": "pivot",
              "tag": "让步前项"
            },
            {
              "text": "現場の生活者の実感は",
              "ruby": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>生活者<rt>せいかつしゃ</rt></ruby>の<ruby>実感<rt>じっかん</rt></ruby>は",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "なお薄いままだ。",
              "ruby": "なお<ruby>薄<rt>うす</rt></ruby>いままだ。",
              "role": "core",
              "tag": "真实判断"
            }
          ]
        },
        {
          "type": "dissect",
          "meta": "解剖②",
          "prompt": "尽管成果展示，作者仍指出什么。",
          "choices": [
            "问题仍存在",
            "成果完全解决问题",
            "没有成果",
            "作者拒绝展示成果"
          ],
          "answer": "问题仍存在",
          "note": "后句是真态度。",
          "audio": "公表された成果を示したにもかかわらず、地域の問題は依然として残る。",
          "segments": [
            {
              "text": "公表された成果を示したにもかかわらず、",
              "ruby": "<ruby>公表<rt>こうひょう</rt></ruby>された<ruby>成果<rt>せいか</rt></ruby>を<ruby>示<rt>しめ</rt></ruby>したにもかかわらず、",
              "role": "pivot",
              "tag": "让步"
            },
            {
              "text": "地域の問題は",
              "ruby": "<ruby>地域<rt>ちいき</rt></ruby>の<ruby>問題<rt>もんだい</rt></ruby>は",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "依然として残る。",
              "ruby": "<ruby>依然<rt>いぜん</rt></ruby>として<ruby>残<rt>のこ</rt></ruby>る。",
              "role": "core",
              "tag": "结论"
            }
          ]
        },
        {
          "type": "dissect",
          "meta": "解剖③",
          "prompt": "剥开“不是辞藻而是支撑”。",
          "choices": [
            "对话支撑社会",
            "对话只是辞藻",
            "社会排斥对话",
            "作者不作判断"
          ],
          "answer": "对话支撑社会",
          "note": "ではなく后的内容是肯定判断。",
          "audio": "対話は単なる美辞ではなく、異なる立場の社会を支える基盤である。",
          "segments": [
            {
              "text": "対話は",
              "ruby": "<ruby>対話<rt>たいわ</rt></ruby>は",
              "role": "subject",
              "tag": "主题"
            },
            {
              "text": "単なる美辞ではなく、",
              "ruby": "<ruby>単<rt>たん</rt></ruby>なる<ruby>美辞<rt>びじ</rt></ruby>ではなく、",
              "role": "pivot",
              "tag": "否定对照"
            },
            {
              "text": "異なる立場の社会を支える基盤である。",
              "ruby": "<ruby>異<rt>こと</rt></ruby>なる<ruby>立場<rt>たちば</rt></ruby>の<ruby>社会<rt>しゃかい</rt></ruby>を<ruby>支<rt>ささ</rt></ruby>える<ruby>基盤<rt>きばん</rt></ruby>である。",
              "role": "core",
              "tag": "真评价"
            }
          ]
        },
        {
          "type": "choice",
          "meta": "态度区",
          "prompt": "抓作者态度优先读哪里。",
          "choices": [
            "逆接后的核心谓语",
            "最前面的名词",
            "括号内容",
            "所有数字"
          ],
          "answer": "逆接后的核心谓语",
          "note": "逆接后是评价落点。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "逆接后的核心谓语"
        }
      ]
    },
    {
      "id": "g-24",
      "number": "32",
      "stage": "stage2",
      "level": "N1",
      "glyph": "★+読解",
      "title": "排序与读解综合模拟",
      "subtitle": "固定块、句末主干和逆接态度合并，完成N1考场式综合判断。",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "制度",
          "kana": "せいど",
          "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>",
          "meaning": "制度",
          "morae": [
            "せ",
            "い",
            "ど"
          ],
          "pitch": 1,
          "bridge": "制度联想"
        },
        {
          "kanji": "試行",
          "kana": "しこう",
          "rubyHtml": "<ruby>試行<rt>しこう</rt></ruby>",
          "meaning": "试行",
          "morae": [
            "し",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "试行联想"
        },
        {
          "kanji": "全国",
          "kana": "ぜんこく",
          "rubyHtml": "<ruby>全国<rt>ぜんこく</rt></ruby>",
          "meaning": "全国",
          "morae": [
            "ぜ",
            "ん",
            "こ",
            "く"
          ],
          "pitch": 0,
          "bridge": "全国联想"
        },
        {
          "kanji": "持続可能性",
          "kana": "じぞくかのうせい",
          "rubyHtml": "<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>",
          "meaning": "可持续性",
          "morae": [
            "じ",
            "ぞ",
            "く",
            "か",
            "の",
            "う",
            "せ",
            "い"
          ],
          "pitch": 0,
          "bridge": "可持续性联想"
        },
        {
          "kanji": "現場",
          "kana": "げんば",
          "rubyHtml": "<ruby>現場<rt>げんば</rt></ruby>",
          "meaning": "现场",
          "morae": [
            "げ",
            "ん",
            "ば"
          ],
          "pitch": 0,
          "bridge": "现场联想"
        },
        {
          "kanji": "見直し",
          "kana": "みなおし",
          "rubyHtml": "<ruby>見直し<rt>みなおし</rt></ruby>",
          "meaning": "修订",
          "morae": [
            "み",
            "な",
            "お",
            "し"
          ],
          "pitch": 0,
          "bridge": "修订联想"
        }
      ],
      "lecture": {
        "coreIdea": "综合题按三步走：先拼固定语块，再找整句最后的判断，最后确认作者是在让步、扩展还是提出必要措施。",
        "englishAnalog": "像英语阅读先拼固定搭配、再找主句谓语、最后判断 however 后的立场；日语把线索集中在句尾和助词里。",
        "formula": "名词＋を皮切りに＋副词＋地点へ＋动词；名词のいかんにかかわらず＋句子；动词辞书形＋には＋名词が必要だ。",
        "contrasts": [
          {
            "form": "試行を皮切りに",
            "sense": "从试点开始扩展",
            "sample": "制度は試行を皮切りに全国へ拡大する。"
          },
          {
            "form": "いかんにかかわらず",
            "sense": "条件不影响结论",
            "sample": "結果のいかんにかかわらず、安全確認を続ける。"
          },
          {
            "form": "高めるには…必要だ",
            "sense": "目标与必要措施",
            "sample": "持続可能性を高めるには、見直しが必要だ。"
          }
        ],
        "examples": [
          {
            "jp": "制度は試行を皮切りに全国へ拡大する。",
            "rubyHtml": "<ruby>制度<rt>せいど</rt></ruby>は<ruby>試行<rt>しこう</rt></ruby>を<ruby>皮切<rt>かわき</rt></ruby>りに<ruby>全国<rt>ぜんこく</rt></ruby>へ<ruby>拡大<rt>かくだい</rt></ruby>する。",
            "highlight": "を皮切りに",
            "zh": "制度以试行为开端扩展到全国。"
          },
          {
            "jp": "結果のいかんにかかわらず、安全確認を続ける。",
            "rubyHtml": "<ruby>結果<rt>けっか</rt></ruby>のいかんにかかわらず、<ruby>安全<rt>あんぜん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>ける。",
            "highlight": "いかんにかかわらず",
            "zh": "不论结果如何都继续确认安全。"
          },
          {
            "jp": "持続可能性を高めるには、現場の声を反映した見直しが必要だ。",
            "rubyHtml": "<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>を<ruby>高<rt>たか</rt></ruby>めるには、<ruby>現場<rt>げんば</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>を<ruby>反映<rt>はんえい</rt></ruby>した<ruby>見直<rt>みなお</rt></ruby>しが<ruby>必要<rt>ひつよう</rt></ruby>だ。",
            "highlight": "高めるには … 必要だ",
            "zh": "要提高可持续性，需要反映现场声音的修订。"
          }
        ],
        "tip": "排序先锁定「を皮切りに」「いかんにかかわらず」等不可拆固定块，再把句末动词放最后。"
      },
      "questions": [
        {
          "type": "star_order",
          "meta": "排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "note": "制度从试点逐步扩展到全国。",
          "prefix": "制度は",
          "suffix": "拡大する。",
          "rubyPrefix": "制度は",
          "rubySuffix": "拡大する。",
          "tokens": [
            "段階的に",
            "全国へ",
            "を皮切りに",
            "一部地域での試行"
          ],
          "answerOrder": [
            "一部地域での試行",
            "を皮切りに",
            "段階的に",
            "全国へ"
          ],
          "starIndex": 1,
          "audio": "制度は一部地域での試行を皮切りに段階的に全国へ拡大する。"
        },
        {
          "type": "dissect",
          "meta": "解剖①",
          "prompt": "概括社论句的最终主张。",
          "choices": [
            "需要听取现场声音并修订",
            "只要试行一次",
            "无需修订",
            "只看全国数据"
          ],
          "answer": "需要听取现场声音并修订",
          "note": "句末必要だ锁定主张。",
          "audio": "社会全体の持続可能性を高めるには、現場の声を反映した見直しが必要だ。",
          "segments": [
            {
              "text": "社会全体の持続可能性を高めるには、",
              "ruby": "<ruby>社会全体<rt>しゃかいぜんたい</rt></ruby>の<ruby>持続可能性<rt>じぞくかのうせい</rt></ruby>を<ruby>高<rt>たか</rt></ruby>めるには、",
              "role": "cause",
              "tag": "目标条件"
            },
            {
              "text": "現場の声を反映した見直しが",
              "ruby": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>を<ruby>反映<rt>はんえい</rt></ruby>した<ruby>見直<rt>みなお</rt></ruby>しが",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "必要だ。",
              "ruby": "<ruby>必要<rt>ひつよう</rt></ruby>だ。",
              "role": "core",
              "tag": "结论"
            }
          ]
        },
        {
          "type": "choice",
          "meta": "条件辨析",
          "prompt": "“不论结果如何”。",
          "choices": [
            "結果のいかんにかかわらず、続ける。",
            "国内にとどまらず、続ける。",
            "説明はおろか、続ける。",
            "成功どころか、続ける。"
          ],
          "answer": "結果のいかんにかかわらず、続ける。",
          "note": "条件不影响后项。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "結果のいかんにかかわらず、続ける。"
        },
        {
          "type": "dissect",
          "meta": "解剖②",
          "prompt": "排序后确认动作方向。",
          "choices": [
            "制度从试点逐步扩展全国",
            "制度立即取消",
            "全国先于试点",
            "只进行安全确认"
          ],
          "answer": "制度从试点逐步扩展全国",
          "note": "を皮切りに标记起点。",
          "audio": "新制度は一部地域での試行を皮切りに段階的に全国へ着実に拡大する。",
          "segments": [
            {
              "text": "新制度は",
              "ruby": "<ruby>新制度<rt>しんせいど</rt></ruby>は",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "一部地域での試行を皮切りに",
              "ruby": "<ruby>一部地域<rt>いちぶちいき</rt></ruby>での<ruby>試行<rt>しこう</rt></ruby>を<ruby>皮切<rt>かわき</rt></ruby>りに",
              "role": "modifier",
              "tag": "起点"
            },
            {
              "text": "段階的に全国へ着実に拡大する。",
              "ruby": "<ruby>段階的<rt>だんかいてき</rt></ruby>に<ruby>全国<rt>ぜんこく</rt></ruby>へ<ruby>着実<rt>ちゃくじつ</rt></ruby>に<ruby>拡大<rt>かくだい</rt></ruby>する。",
              "role": "core",
              "tag": "动作"
            }
          ]
        }
      ]
    },
    {
      "id": "gx-n1-1",
      "stage": "stage2",
      "level": "N1",
      "glyph": "なり",
      "title": "瞬间联动与极限条件",
      "subtitle": "四种“刚一……就……”的时间切片",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "到着",
          "kana": "とうちゃく",
          "rubyHtml": "<ruby>到着<rt>とうちゃく</rt></ruby>",
          "meaning": "到达",
          "morae": [
            "と",
            "う",
            "ちゃ",
            "く"
          ],
          "pitch": 0,
          "bridge": "抵达某处"
        },
        {
          "kanji": "開始",
          "kana": "かいし",
          "rubyHtml": "<ruby>開始<rt>かいし</rt></ruby>",
          "meaning": "开始",
          "morae": [
            "か",
            "い",
            "し"
          ],
          "pitch": 1,
          "bridge": "事情启动"
        },
        {
          "kanji": "直後",
          "kana": "ちょくご",
          "rubyHtml": "<ruby>直後<rt>ちょくご</rt></ruby>",
          "meaning": "刚刚之后",
          "morae": [
            "ちょ",
            "く",
            "ご"
          ],
          "pitch": 1,
          "bridge": "紧接着的时间"
        },
        {
          "kanji": "目覚める",
          "kana": "めざめる",
          "rubyHtml": "<ruby>目覚める<rt>めざめる</rt></ruby>",
          "meaning": "醒来",
          "morae": [
            "め",
            "ざ",
            "め",
            "る"
          ],
          "pitch": 3,
          "bridge": "从睡眠醒来"
        },
        {
          "kanji": "鳴る",
          "kana": "なる",
          "rubyHtml": "<ruby>鳴る<rt>なる</rt></ruby>",
          "meaning": "鸣响",
          "morae": [
            "な",
            "る"
          ],
          "pitch": 1,
          "bridge": "声音响起"
        },
        {
          "kanji": "立ち上がる",
          "kana": "たちあがる",
          "rubyHtml": "<ruby>立ち上がる<rt>たちあがる</rt></ruby>",
          "meaning": "站起",
          "morae": [
            "た",
            "ち",
            "あ",
            "が",
            "る"
          ],
          "pitch": 4,
          "bridge": "从座位起身"
        }
      ],
      "lecture": {
        "coreIdea": "四个句型都快，却各有镜头：「が早いか」「や否や」强调前后几乎同时；「なり」前项一发生，主语立刻做下一动作；「そばから」则是刚做完就反复发生，带“屡屡如此”的无奈。",
        "englishAnalog": "“as soon as” 可译为「が早いか／や否や／なり」；“every time just after” 才是「そばから」。",
        "formula": "动词辞书形＋が早いか／や否や；动词辞书形＋なり；动词辞书形＋そばから。",
        "contrasts": [
          {
            "form": "到着するが早いか",
            "sense": "刚到便发生",
            "sample": "到着するが早いか、開始の合図が出た。"
          },
          {
            "form": "目覚めるや否や",
            "sense": "醒来立即",
            "sample": "目覚めるや否や、電話が鳴った。"
          },
          {
            "form": "立ち上がるなり",
            "sense": "一站起就",
            "sample": "彼は立ち上がるなり、部屋を出た。"
          },
          {
            "form": "説明するそばから",
            "sense": "刚说明又反复",
            "sample": "説明するそばから、質問が出る。"
          }
        ],
        "examples": [
          {
            "jp": "到着するが早いか、開始の合図が出た。",
            "rubyHtml": "<ruby>到着<rt>とうちゃく</rt></ruby>するが早いか、<ruby>開始<rt>かいし</rt></ruby>の<ruby>合図<rt>あいず</rt></ruby>が<ruby>出<rt>で</rt></ruby>た。",
            "highlight": "が早いか",
            "zh": "刚到达，开始信号就发出了。"
          },
          {
            "jp": "目覚めるや否や、電話が鳴った。",
            "rubyHtml": "<ruby>目覚<rt>めざ</rt></ruby>めるや否や、<ruby>電話<rt>でんわ</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>った。",
            "highlight": "や否や",
            "zh": "刚醒来电话就响了。"
          },
          {
            "jp": "説明するそばから、質問が出る。",
            "rubyHtml": "<ruby>説明<rt>せつめい</rt></ruby>するそばから、<ruby>質問<rt>しつもん</rt></ruby>が<ruby>出<rt>で</rt></ruby>る。",
            "highlight": "そばから",
            "zh": "刚说明完问题就接连出现。"
          }
        ],
        "tip": "「そばから」不是一次性的瞬间连接，而是同样的事不断重演，句中常出现“又、总是”的语感。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "瞬间表达",
          "prompt": "“刚一到达，开始信号就发出”应选哪句？",
          "choices": [
            "到着するが早いか、開始の合図が出た。",
            "到着するそばから、開始の合図が出た。",
            "到着するつつも、開始の合図が出た。",
            "到着するからには、開始の合図が出た。"
          ],
          "answer": "到着するが早いか、開始の合図が出た。",
          "note": "一次性紧接发生，用「が早いか」。",
          "displayJp": "開始の合図が出た。",
          "displayRuby": "開始の合図が出た。",
          "audio": "開始の合図が出た。"
        },
        {
          "type": "cloze",
          "meta": "接续",
          "prompt": "补成“他刚坐下就打开资料”。",
          "choices": [
            "なり",
            "や否や",
            "そばから",
            "に際して"
          ],
          "answer": "なり",
          "note": "「なり」接辞书形，后项主语通常与前项相同。",
          "sentenceBefore": "彼は席に着く",
          "sentenceAfter": "、資料を開いた。",
          "rubyBefore": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>席<rt>せき</rt></ruby>に<ruby>着<rt>つ</rt></ruby>く",
          "rubyAfter": "、<ruby>資料<rt>しりょう</rt></ruby>を<ruby>開<rt>ひら</rt></ruby>いた。",
          "translationHint": "他刚坐下就打开资料。",
          "audio": "彼は席に着くなり、資料を開いた。"
        },
        {
          "type": "star_order",
          "meta": "真题级排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "",
          "suffix": "。",
          "rubyPrefix": "",
          "rubySuffix": "。",
          "tokens": [
            "電話が",
            "目覚める",
            "鳴った",
            "や否や"
          ],
          "answerOrder": [
            "目覚める",
            "や否や",
            "電話が",
            "鳴った"
          ],
          "starIndex": 1,
          "audio": "目覚めるや否や電話が鳴った。",
          "note": "「や否や」整体连接前后两个瞬间动作。"
        },
        {
          "type": "dissect",
          "meta": "瞬间与反复",
          "prompt": "判断「そばから」后的真实情形。",
          "segments": [
            {
              "text": "説明するそばから、",
              "ruby": "<ruby>説明<rt>せつめい</rt></ruby>するそばから、",
              "role": "cause",
              "tag": "反复触发"
            },
            {
              "text": "質問が",
              "ruby": "<ruby>質問<rt>しつもん</rt></ruby>が",
              "role": "subject",
              "tag": "出现主体"
            },
            {
              "text": "出る。",
              "ruby": "<ruby>出<rt>で</rt></ruby>る。",
              "role": "core",
              "tag": "核心结果"
            }
          ],
          "choices": [
            "刚说明完问题就反复出现",
            "说明前完全没有问题",
            "电话刚响一次",
            "到达后才开始说明"
          ],
          "answer": "刚说明完问题就反复出现",
          "note": "「そばから」带重复发生的语感。",
          "audio": "説明するそばから、質問が出る。"
        }
      ],
      "number": "33"
    },
    {
      "id": "gx-n1-2",
      "stage": "stage2",
      "level": "N1",
      "glyph": "ならでは",
      "title": "唯一性、顺势与不顾",
      "subtitle": "把“只有这里、顶着困难、正因为”读出力度",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "地域",
          "kana": "ちいき",
          "rubyHtml": "<ruby>地域<rt>ちいき</rt></ruby>",
          "meaning": "地区",
          "morae": [
            "ち",
            "い",
            "き"
          ],
          "pitch": 1,
          "bridge": "地方范围"
        },
        {
          "kanji": "独自",
          "kana": "どくじ",
          "rubyHtml": "<ruby>独自<rt>どくじ</rt></ruby>",
          "meaning": "独自",
          "morae": [
            "ど",
            "く",
            "じ"
          ],
          "pitch": 1,
          "bridge": "自己的特色"
        },
        {
          "kanji": "困難",
          "kana": "こんなん",
          "rubyHtml": "<ruby>困難<rt>こんなん</rt></ruby>",
          "meaning": "困难",
          "morae": [
            "こ",
            "ん",
            "な",
            "ん"
          ],
          "pitch": 1,
          "bridge": "阻力与难处"
        },
        {
          "kanji": "批判",
          "kana": "ひはん",
          "rubyHtml": "<ruby>批判<rt>ひはん</rt></ruby>",
          "meaning": "批判",
          "morae": [
            "ひ",
            "は",
            "ん"
          ],
          "pitch": 1,
          "bridge": "指出问题"
        },
        {
          "kanji": "信念",
          "kana": "しんねん",
          "rubyHtml": "<ruby>信念<rt>しんねん</rt></ruby>",
          "meaning": "信念",
          "morae": [
            "し",
            "ん",
            "ね",
            "ん"
          ],
          "pitch": 1,
          "bridge": "坚定的信条"
        },
        {
          "kanji": "研究者",
          "kana": "けんきゅうしゃ",
          "rubyHtml": "<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>",
          "meaning": "研究者",
          "morae": [
            "け",
            "ん",
            "きゅ",
            "う",
            "しゃ"
          ],
          "pitch": 3,
          "bridge": "从事研究的人"
        }
      ],
      "lecture": {
        "coreIdea": "「ならでは」锁定“只有这个主体才有”；「をものともせず」写出无视困难的强硬；「を押して」表示顶着身体或现实负担硬做；「てこそ」强调条件成立后价值才真正显现。",
        "englishAnalog": "“unique to／characteristic of” 对应「ならでは」，“braving” 对应「をものともせず」，“despite one’s condition” 对应「を押して」，“only by doing … can” 对应「てこそ」。",
        "formula": "名词＋ならではの＋名词；名词＋をものともせず；名词＋を押して；动词て形＋こそ。",
        "contrasts": [
          {
            "form": "この地域ならではの",
            "sense": "只有此地才有",
            "sample": "この地域ならではの独自の文化がある。"
          },
          {
            "form": "批判をものともせず",
            "sense": "不把批判当回事",
            "sample": "研究者は批判をものともせず、研究を続けた。"
          },
          {
            "form": "困難を押して",
            "sense": "顶着困难坚持",
            "sample": "困難を押して、計画を実施した。"
          },
          {
            "form": "努力してこそ",
            "sense": "正因为努力才",
            "sample": "努力してこそ、結果が出る。"
          }
        ],
        "examples": [
          {
            "jp": "この地域ならではの独自の文化がある。",
            "rubyHtml": "この<ruby>地域<rt>ちいき</rt></ruby>ならではの<ruby>独自<rt>どくじ</rt></ruby>の<ruby>文化<rt>ぶんか</rt></ruby>がある。",
            "highlight": "ならでは",
            "zh": "有只有这个地区才有的独特文化。"
          },
          {
            "jp": "研究者は批判をものともせず、研究を続けた。",
            "rubyHtml": "<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>は<ruby>批判<rt>ひはん</rt></ruby>をものともせず、研究を<ruby>続<rt>つづ</rt></ruby>けた。",
            "highlight": "ものともせず",
            "zh": "研究者不顾批判继续研究。"
          },
          {
            "jp": "努力してこそ、結果が出る。",
            "rubyHtml": "<ruby>努力<rt>どりょく</rt></ruby>してこそ、<ruby>結果<rt>けっか</rt></ruby>が<ruby>出<rt>で</rt></ruby>る。",
            "highlight": "てこそ",
            "zh": "正因为努力，才会有结果。"
          }
        ],
        "tip": "「を押して」多与体力、时间、立场等负担搭配，单纯“无视批判”优先用「をものともせず」。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "唯一性",
          "prompt": "“只有这个地区才有的独自文化”应选哪句？",
          "choices": [
            "この地域ならではの独自の文化",
            "この地域を押しての独自の文化",
            "この地域をものともせずの独自の文化",
            "この地域てこその独自の文化"
          ],
          "answer": "この地域ならではの独自の文化",
          "note": "「ならではの」限定主体的独特性。",
          "displayJp": "独自の文化がある。",
          "displayRuby": "独自の文化がある。",
          "audio": "独自の文化がある。"
        },
        {
          "type": "cloze",
          "meta": "不顾困难",
          "prompt": "补成“研究者不顾批判继续研究”。",
          "choices": [
            "ものともせず",
            "ならでは",
            "を押して",
            "てこそ"
          ],
          "answer": "ものともせず",
          "note": "批判是外部阻力，用「をものともせず」。",
          "sentenceBefore": "研究者は批判を",
          "sentenceAfter": "、研究を続けた。",
          "rubyBefore": "<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>は<ruby>批判<rt>ひはん</rt></ruby>を",
          "rubyAfter": "、<ruby>研究<rt>けんきゅう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた。",
          "translationHint": "研究者不顾批判继续研究。",
          "audio": "研究者は批判をものともせず、研究を続けた。"
        },
        {
          "type": "dissect",
          "meta": "高阶长句",
          "prompt": "判断研究者的态度。",
          "segments": [
            {
              "text": "困難をものともせず、",
              "ruby": "<ruby>困難<rt>こんなん</rt></ruby>をものともせず、",
              "role": "cause",
              "tag": "无视阻力"
            },
            {
              "text": "研究者は",
              "ruby": "<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>は",
              "role": "subject",
              "tag": "行动主体"
            },
            {
              "text": "独自の方法を貫いた。",
              "ruby": "<ruby>独自<rt>どくじ</rt></ruby>の<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>貫<rt>つらぬ</rt></ruby>いた。",
              "role": "core",
              "tag": "核心行动"
            }
          ],
          "choices": [
            "研究者无视困难贯彻独自方法",
            "研究者因困难放弃方法",
            "研究者只记录批判",
            "研究者等待困难消失"
          ],
          "answer": "研究者无视困难贯彻独自方法",
          "note": "「ものともせず」表示把困难视作不足为惧。",
          "audio": "困難をものともせず、研究者は独自の方法を貫いた。"
        },
        {
          "type": "star_order",
          "meta": "真题级排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "",
          "suffix": "。",
          "rubyPrefix": "",
          "rubySuffix": "。",
          "tokens": [
            "結果が",
            "努力して",
            "出る",
            "こそ"
          ],
          "answerOrder": [
            "努力して",
            "こそ",
            "結果が",
            "出る"
          ],
          "starIndex": 1,
          "audio": "努力してこそ結果が出る。",
          "note": "「てこそ」把努力设为结果成立的必要条件。"
        }
      ],
      "number": "34"
    },
    {
      "id": "gx-n1-3",
      "stage": "stage2",
      "level": "N1",
      "glyph": "めく",
      "title": "高阶书面评价与推量",
      "subtitle": "用「めく・きらいがある・に足る・に難くない」读出评论文的态度强度",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "皮肉",
          "kana": "ひにく",
          "rubyHtml": "<ruby>皮肉<rt>ひにく</rt></ruby>",
          "meaning": "讽刺；挖苦",
          "morae": [
            "ひ",
            "に",
            "く"
          ],
          "pitch": 0,
          "bridge": "皮肤之肉被反话刺到，联想讽刺"
        },
        {
          "kanji": "傾向",
          "kana": "けいこう",
          "rubyHtml": "<ruby>傾向<rt>けいこう</rt></ruby>",
          "meaning": "倾向",
          "morae": [
            "け",
            "い",
            "こ",
            "う"
          ],
          "pitch": 0,
          "bridge": "倾斜的方向就是倾向"
        },
        {
          "kanji": "妥当",
          "kana": "だとう",
          "rubyHtml": "<ruby>妥当<rt>だとう</rt></ruby>",
          "meaning": "妥当；恰当",
          "morae": [
            "だ",
            "と",
            "う"
          ],
          "pitch": 0,
          "bridge": "妥善到位即妥当"
        },
        {
          "kanji": "評価",
          "kana": "ひょうか",
          "rubyHtml": "<ruby>評価<rt>ひょうか</rt></ruby>",
          "meaning": "评价",
          "morae": [
            "ひょ",
            "う",
            "か"
          ],
          "pitch": 0,
          "bridge": "表（ひょう）明价值就是评价"
        },
        {
          "kanji": "証拠",
          "kana": "しょうこ",
          "rubyHtml": "<ruby>証拠<rt>しょうこ</rt></ruby>",
          "meaning": "证据",
          "morae": [
            "しょ",
            "う",
            "こ"
          ],
          "pitch": 1,
          "bridge": "证明留下的依据是证据"
        },
        {
          "kanji": "難くない",
          "kana": "かたくない",
          "rubyHtml": "<ruby>難<rt>かた</rt></ruby>くない",
          "meaning": "不难；不难想象",
          "morae": [
            "か",
            "た",
            "く",
            "な",
            "い"
          ],
          "pitch": 0,
          "bridge": "难（かた）却不难"
        }
      ],
      "lecture": {
        "coreIdea": "评论文常把判断藏在名词后面。「めく」把对象写出某种气息，「きらいがある」指出偏向但保留余地；「に足る」给出足够资格，「に難くない」则让推量显得顺理成章。",
        "englishAnalog": "可对应“sound somewhat…／tend to…／be worthy of…／it is not hard to…”，语气从观察到评价再到推断。",
        "formula": "名词＋めく；动词辞书形／名词の＋きらいがある；名词＋に足る；动词辞书形＋に難くない。",
        "contrasts": [
          {
            "form": "春めいた",
            "sense": "带有春天气息",
            "sample": "春めいた風が吹く。"
          },
          {
            "form": "忘れがちのきらいがある",
            "sense": "有容易忘记的倾向",
            "sample": "安全確認を忘れがちのきらいがある。"
          },
          {
            "form": "信頼に足る",
            "sense": "足以信赖",
            "sample": "信頼に足る証拠だ。"
          },
          {
            "form": "想像に難くない",
            "sense": "不难想象",
            "sample": "混乱は想像に難くない。"
          }
        ],
        "examples": [
          {
            "jp": "その発言は皮肉めいて聞こえる。",
            "rubyHtml": "<ruby>その発言<rt>そのはつげん</rt></ruby>は<ruby>皮肉<rt>ひにく</rt></ruby>めいて<ruby>聞<rt>き</rt></ruby>こえる。",
            "highlight": "皮肉めいて",
            "zh": "那番话听起来带有讽刺意味。"
          },
          {
            "jp": "彼の説明には独断に走るきらいがある。",
            "rubyHtml": "<ruby>彼<rt>かれ</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>には<ruby>独断<rt>どくだん</rt></ruby>に<ruby>走<rt>はし</rt></ruby>るきらいがある。",
            "highlight": "独断に走るきらいがある",
            "zh": "他的说明有偏向独断的倾向。"
          },
          {
            "jp": "この資料は判断材料に足るが、結論を急ぐのは早計だ。",
            "rubyHtml": "この<ruby>資料<rt>しりょう</rt></ruby>は<ruby>判断材料<rt>はんだんざいりょう</rt></ruby>に<ruby>足<rt>た</rt></ruby>るが、<ruby>結論<rt>けつろん</rt></ruby>を<ruby>急<rt>いそ</rt></ruby>ぐのは<ruby>早計<rt>そうけい</rt></ruby>だ。",
            "highlight": "判断材料に足る",
            "zh": "这份资料足以作为判断材料，但急于下结论还为时过早。"
          }
        ],
        "tip": "「きらいがある」不是单纯“讨厌”，后面接倾向性行为；「に足る」前面放资格或价值名词。"
      },
      "questions": [
        {
          "type": "choice",
          "meta": "语气辨析",
          "prompt": "选择最适合表达“带有现代气息”的句子。",
          "choices": [
            "現代めいたデザインだ。",
            "現代に足るデザインだ。",
            "現代に難くないデザインだ。",
            "現代のきらいがあるデザインだ。"
          ],
          "answer": "現代めいたデザインだ。",
          "note": "「名词＋めく」表示呈现该名词的气息。",
          "displayJp": "",
          "displayRuby": "",
          "audio": "現代めいたデザインだ。"
        },
        {
          "type": "cloze",
          "meta": "固定搭配",
          "prompt": "填入“足以信赖的证据”。",
          "choices": [
            "信頼に足る",
            "信頼めく",
            "信頼に難くない",
            "信頼のきらいがある"
          ],
          "answer": "信頼に足る",
          "note": "「名词＋に足る」表示达到某种评价标准。",
          "sentenceBefore": "これは",
          "sentenceAfter": "証拠だ。",
          "rubyBefore": "これは",
          "rubyAfter": "証拠だ。",
          "translationHint": "足以信赖的证据",
          "audio": "これは信頼に足る証拠だ。"
        },
        {
          "type": "dissect",
          "meta": "长句解剖",
          "prompt": "解剖句子，判断作者对报告可信度的最终评价。",
          "segments": [
            {
              "text": "複数の専門家が検証した結果は",
              "ruby": "<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>専門家<rt>せんもんか</rt></ruby>が<ruby>検証<rt>けんしょう</rt></ruby>した<ruby>結果<rt>けっか</rt></ruby>は",
              "role": "subject",
              "tag": "主语"
            },
            {
              "text": "判断材料に足るものの",
              "ruby": "<ruby>判断材料<rt>はんだんざいりょう</rt></ruby>に<ruby>足<rt>た</rt></ruby>るものの",
              "role": "pivot",
              "tag": "让步"
            },
            {
              "text": "報告書には断定を急ぐきらいがある。",
              "ruby": "<ruby>報告書<rt>ほうこくしょ</rt></ruby>には<ruby>断定<rt>だんてい</rt></ruby>を<ruby>急<rt>いそ</rt></ruby>ぐきらいがある。",
              "role": "core",
              "tag": "结论"
            }
          ],
          "choices": [
            "证据可作判断材料，但报告书有急于断定的倾向",
            "专家没有进行验证",
            "报告书完全不可信",
            "证据不足以作判断"
          ],
          "answer": "证据可作判断材料，但报告书有急于断定的倾向",
          "note": "「ものの」引出让步，「きらいがある」保留批评力度。",
          "audio": "複数の専門家が検証した結果は判断材料に足るものの報告書には断定を急ぐきらいがある。"
        },
        {
          "type": "dissect",
          "meta": "长句解剖",
          "prompt": "解剖句末推量，选出“并不难想象”的对象。",
          "segments": [
            {
              "text": "情報公開が遅れれば",
              "ruby": "<ruby>情報公開<rt>じょうほうこうかい</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れれば",
              "role": "cause",
              "tag": "条件"
            },
            {
              "text": "市民の不信が広がることは",
              "ruby": "<ruby>市民<rt>しみん</rt></ruby>の<ruby>不信<rt>ふしん</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がることは",
              "role": "subject",
              "tag": "推量对象"
            },
            {
              "text": "想像に難くない。",
              "ruby": "<ruby>想像<rt>そうぞう</rt></ruby>に<ruby>難<rt>かた</rt></ruby>くない。",
              "role": "core",
              "tag": "结论"
            }
          ],
          "choices": [
            "市民不信任扩大并不难想象",
            "信息公开一定会提前",
            "市民已经完全信任",
            "不需要公开信息"
          ],
          "answer": "市民不信任扩大并不难想象",
          "note": "「ことは想像に難くない」将前面的事实整体作为推量对象。",
          "audio": "情報公開が遅れれば市民の不信が広がることは想像に難くない。"
        }
      ],
      "number": "35"
    },
    {
      "id": "gx-n1-4",
      "stage": "stage2",
      "level": "N1",
      "glyph": "精読",
      "title": "N1评论文隐喻与隐含前提精读",
      "subtitle": "在长句中抓住比喻、转折和未明说的前提",
      "minutes": 8,
      "preVocab": [
        {
          "kanji": "比喩",
          "kana": "ひゆ",
          "rubyHtml": "<ruby>比喩<rt>ひゆ</rt></ruby>",
          "meaning": "比喻",
          "morae": [
            "ひ",
            "ゆ"
          ],
          "pitch": 0,
          "bridge": "把事物相比就是比喻"
        },
        {
          "kanji": "前提",
          "kana": "ぜんてい",
          "rubyHtml": "<ruby>前提<rt>ぜんてい</rt></ruby>",
          "meaning": "前提",
          "morae": [
            "ぜ",
            "ん",
            "て",
            "い"
          ],
          "pitch": 0,
          "bridge": "走在前面的条件是前提"
        },
        {
          "kanji": "看過",
          "kana": "かんか",
          "rubyHtml": "<ruby>看過<rt>かんか</rt></ruby>",
          "meaning": "忽视；放过",
          "morae": [
            "か",
            "ん",
            "か"
          ],
          "pitch": 1,
          "bridge": "看见却略过就是看过"
        },
        {
          "kanji": "脆弱",
          "kana": "ぜいじゃく",
          "rubyHtml": "<ruby>脆弱<rt>ぜいじゃく</rt></ruby>",
          "meaning": "脆弱",
          "morae": [
            "ぜ",
            "い",
            "じゃ",
            "く"
          ],
          "pitch": 0,
          "bridge": "脆弱易碎"
        },
        {
          "kanji": "余波",
          "kana": "よは",
          "rubyHtml": "<ruby>余波<rt>よは</rt></ruby>",
          "meaning": "余波",
          "morae": [
            "よ",
            "は"
          ],
          "pitch": 1,
          "bridge": "波过后仍有余波"
        },
        {
          "kanji": "見落とす",
          "kana": "みおとす",
          "rubyHtml": "<ruby>見落<rt>みお</rt></ruby>とす",
          "meaning": "看漏；忽略",
          "morae": [
            "み",
            "お",
            "と",
            "す"
          ],
          "pitch": 0,
          "bridge": "看到却掉落视线之外"
        }
      ],
      "lecture": {
        "coreIdea": "N1评论文把立场藏在比喻和省略里。先找句末断言，再问“作者把什么当作前提”，最后用转折词确认真正主张。",
        "englishAnalog": "像英文社论的 metaphor + implied premise + however：比喻提供态度，省略提供条件，转折决定落点。",
        "formula": "比喻名词＋のように／まるで；AもののB；名词を看過できない；句末断言回收全文。",
        "contrasts": [
          {
            "form": "議論の土台",
            "sense": "把基础比作地基",
            "sample": "議論の土台が揺らいでいる。"
          },
          {
            "form": "評価は高いものの",
            "sense": "承认前项后转向限制",
            "sample": "評価は高いものの、課題は残る。"
          },
          {
            "form": "脆弱性を看過できない",
            "sense": "不能忽视风险",
            "sample": "制度の脆弱性を看過できない。"
          }
        ],
        "examples": [
          {
            "jp": "改革の土台が揺らげば、短期的な成果を誇る制度であっても、予期せぬ余波は現場に及ぶ。",
            "rubyHtml": "<ruby>改革<rt>かいかく</rt></ruby>の<ruby>土台<rt>どだい</rt></ruby>が<ruby>揺<rt>ゆ</rt></ruby>らげば、<ruby>短期的<rt>たんきてき</rt></ruby>な<ruby>成果<rt>せいか</rt></ruby>を<ruby>誇<rt>ほこ</rt></ruby>る<ruby>制度<rt>せいど</rt></ruby>であっても、<ruby>予期<rt>よき</rt></ruby>せぬ<ruby>余波<rt>よは</rt></ruby>は<ruby>現場<rt>げんば</rt></ruby>に<ruby>及<rt>およ</rt></ruby>ぶ。",
            "highlight": "改革の土台が揺らげば",
            "zh": "改革的地基一旦动摇，即使制度夸耀短期成果，无法预料的余波也会波及现场。"
          },
          {
            "jp": "評価は高いものの、脆弱性を看過できない。",
            "rubyHtml": "<ruby>評価<rt>ひょうか</rt></ruby>は<ruby>高<rt>たか</rt></ruby>いものの、<ruby>脆弱性<rt>ぜいじゃくせい</rt></ruby>を<ruby>看過<rt>かんか</rt></ruby>できない。",
            "highlight": "高いものの … 看過できない",
            "zh": "评价虽高，却不能忽视脆弱性。"
          },
          {
            "jp": "数字だけを追う議論は、測定できない生活上の負担や地域差という前提を見落としがちだ。",
            "rubyHtml": "<ruby>数字<rt>すうじ</rt></ruby>だけを<ruby>追<rt>お</rt></ruby>う<ruby>議論<rt>ぎろん</rt></ruby>は、<ruby>測定<rt>そくてい</rt></ruby>できない<ruby>生活上<rt>せいかつじょう</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>や<ruby>地域差<rt>ちいきさ</rt></ruby>という<ruby>前提<rt>ぜんてい</rt></ruby>を<ruby>見落<rt>みお</rt></ruby>としがちだ。",
            "highlight": "測定できない生活上の負担や地域差という前提を見落としがちだ",
            "zh": "只追逐数字的讨论容易漏掉无法测量的生活负担和地域差这一前提。"
          }
        ],
        "tip": "长句先圈出「ものの」「ば」等连接点，再回看句末。比喻词常承担作者态度，不要只按字面翻译。"
      },
      "questions": [
        {
          "type": "dissect",
          "meta": "隐喻精读",
          "prompt": "根据句中隐喻，判断“土台”指代什么。",
          "segments": [
            {
              "text": "改革の土台が揺らげば、短期的な成果を誇る制度であっても、",
              "ruby": "<ruby>改革<rt>かいかく</rt></ruby>の<ruby>土台<rt>どだい</rt></ruby>が<ruby>揺<rt>ゆ</rt></ruby>らげば、<ruby>短期的<rt>たんきてき</rt></ruby>な<ruby>成果<rt>せいか</rt></ruby>を<ruby>誇<rt>ほこ</rt></ruby>る<ruby>制度<rt>せいど</rt></ruby>であっても、",
              "role": "cause",
              "tag": "比喻条件"
            },
            {
              "text": "予期せぬ余波は",
              "ruby": "<ruby>予期<rt>よき</rt></ruby>せぬ<ruby>余波<rt>よは</rt></ruby>は",
              "role": "subject",
              "tag": "结果主语"
            },
            {
              "text": "現場に及ぶ。",
              "ruby": "<ruby>現場<rt>げんば</rt></ruby>に<ruby>及<rt>およ</rt></ruby>ぶ。",
              "role": "core",
              "tag": "结果"
            }
          ],
          "choices": [
            "支撑改革的基础条件",
            "改革宣传的口号",
            "现场工作人员",
            "制度实施后的余波"
          ],
          "answer": "支撑改革的基础条件",
          "note": "「土台」是基础的比喻，揺らぐ表示基础不稳。",
          "audio": "改革の土台が揺らげば制度の余波は現場に及ぶ。"
        },
        {
          "type": "dissect",
          "meta": "转折精读",
          "prompt": "句中「ものの」之后，作者真正强调的风险是什么。",
          "segments": [
            {
              "text": "評価は高いものの、",
              "ruby": "<ruby>評価<rt>ひょうか</rt></ruby>は<ruby>高<rt>たか</rt></ruby>いものの、",
              "role": "pivot",
              "tag": "让步"
            },
            {
              "text": "運用の脆弱性を",
              "ruby": "<ruby>運用<rt>うんよう</rt></ruby>の<ruby>脆弱性<rt>ぜいじゃくせい</rt></ruby>を",
              "role": "object",
              "tag": "宾语"
            },
            {
              "text": "看過できず、利用者への説明責任まで果たしたとは言い難い。",
              "ruby": "<ruby>看過<rt>かんか</rt></ruby>できず、<ruby>利用者<rt>りようしゃ</rt></ruby>への<ruby>説明責任<rt>せつめいせきにん</rt></ruby>まで<ruby>果<rt>は</rt></ruby>たしたとは<ruby>言<rt>い</rt></ruby>い<ruby>難<rt>がた</rt></ruby>い。",
              "role": "core",
              "tag": "主张"
            }
          ],
          "choices": [
            "制度的脆弱性不能被忽视",
            "制度评价完全不高",
            "作者主张立即废除制度",
            "现场已经没有任何风险"
          ],
          "answer": "制度的脆弱性不能被忽视",
          "note": "转折后是作者的落点，「看過できない」表达不能放任。",
          "audio": "評価は高いものの制度の脆弱性を看過できない。"
        },
        {
          "type": "dissect",
          "meta": "前提精读",
          "prompt": "判断句子隐含的前提。",
          "segments": [
            {
              "text": "数字だけを追う議論は、",
              "ruby": "<ruby>数字<rt>すうじ</rt></ruby>だけを<ruby>追<rt>お</rt></ruby>う<ruby>議論<rt>ぎろん</rt></ruby>は、",
              "role": "subject",
              "tag": "对象"
            },
            {
              "text": "測定できない生活上の負担や地域差という前提を",
              "ruby": "<ruby>測定<rt>そくてい</rt></ruby>できない<ruby>生活上<rt>せいかつじょう</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>や<ruby>地域差<rt>ちいきさ</rt></ruby>という<ruby>前提<rt>ぜんてい</rt></ruby>を",
              "role": "object",
              "tag": "忽略对象"
            },
            {
              "text": "見落としがちだ。",
              "ruby": "<ruby>見落<rt>みお</rt></ruby>としがちだ。",
              "role": "core",
              "tag": "倾向"
            }
          ],
          "choices": [
            "有效讨论还需检视数字背后的条件",
            "数字永远不可靠",
            "只要数字足够多就没有问题",
            "前提与讨论毫无关系"
          ],
          "answer": "有效讨论还需检视数字背后的条件",
          "note": "「見えない前提」暗示数据之外仍有支撑结论的条件。",
          "audio": "数字だけを追う議論は測定できない生活上の負担や地域差という前提を見落としがちだ。"
        },
        {
          "type": "star_order",
          "meta": "考场排序",
          "prompt": "按正确语序排列四个词块（第 2 格为考场 ★ 位）",
          "prefix": "改革は",
          "suffix": "必要だ。",
          "rubyPrefix": "<ruby>改革<rt>かいかく</rt></ruby>は",
          "rubySuffix": "必要だ。",
          "tokens": [
            "現場の声を",
            "反映することが",
            "制度の脆弱性を",
            "看過せず"
          ],
          "answerOrder": [
            "制度の脆弱性を",
            "看過せず",
            "現場の声を",
            "反映することが"
          ],
          "starIndex": 1,
          "audio": "改革は制度の脆弱性を看過せず現場の声を反映することが必要だ。",
          "note": "「Aを看過せずBを反映することが必要だ」先并列两个动作，再接名词化结论。"
        }
      ],
      "number": "36"
    }
  ]
};
