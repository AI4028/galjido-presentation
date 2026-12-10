/* Public presentation content; internal notes and raw QA are omitted. */
window.DECK = {
  "title": "갈지도 | 최종 발표",
  "width": 1600,
  "height": 900,
  "sceneDuration": 10,
  "finalAt": 6,
  "motionSeconds": {
    "cover": 3.8,
    "word": 1.55,
    "which": 4.6,
    "information": 4.5,
    "field": 4.6,
    "situations": 5.2,
    "users": 4.4,
    "connection": 4.8,
    "reveal": 2.6,
    "visit": 4.9,
    "navigation": 3.2,
    "proximity": 5.2,
    "impact": 3.4,
    "choose": 2.3,
    "delivery": 5.4,
    "modes": 4.2,
    "identity": 4.8,
    "ble": 5.8,
    "reading": 4.8,
    "recovery": 5.5,
    "validation": 4.4,
    "timing": 5.7,
    "issue": 4.3,
    "fix": 4.9,
    "feedback": 4.3,
    "outcome": 4.4,
    "expansion": 4.7,
    "team": 3.5,
    "thanks": 3.6,
    "closing": 3.5,
    "letter": 6.5,
    "screenreader": 3.2,
    "contrast": 3.8,
    "contrast-distribution": 3.8,
    "vertical": 3.3,
    "voice-search": 3.8,
    "floor-demo": 5.8,
    "indoor-future": 3.6,
    "onboarding": 3.8,
    "favorites": 3.8,
    "qa-method": 3.4,
    "qa-improvement": 3.8,
    "appendix": 3.1
  },
  "brand": {
    "brown": "#654B3C",
    "beige": "#EDE3DA",
    "paper": "#FAF8F5",
    "ink": "#2F2A24"
  },
  "audio": {
    "button": "audio/button.m4a",
    "buttonStart": 0.36
  },
  "app": {
    "main": "images/app/main-page.png"
  },
  "fieldSituations": [
    "휠체어로 갔다가,\n에스컬레이터 앞에서 돌아왔어요",
    "다 왔다는데,\n매장이 어디 있는지 못 찾겠어요",
    "접근성 기능이 있어도,\n주문이 너무 오래 걸려요",
    "키오스크가 높아서,\n앉은 채로 누르기 어려워요",
    "테이블오더와 QR도\n사용하기 불편해요",
    "앱으로 주문하려 해도,\n원하는 선택이 막혀요"
  ],
  "quiz": {
    "anchors": [
      4.6,
      6.9,
      9.3
    ],
    "starts": [
      4.9,
      7.3
    ],
    "cards": [
      {
        "label": "먹고 가기",
        "icon": "food"
      },
      {
        "label": "포장하기",
        "icon": "bag"
      },
      {
        "label": "Drive-Thru",
        "icon": "car"
      },
      {
        "label": "배달 받기",
        "icon": "delivery"
      }
    ]
  },
  "teamMembers": [
    {
      "name": "김진우",
      "initial": "김",
      "role": "PM\nFinance / BI",
      "photo": "images/people/jinwoo-e8e7ef88-512.jpg"
    },
    {
      "name": "유선재",
      "initial": "유",
      "role": "Front-end (UI/UX)\nQA",
      "photo": "images/people/seonjae-33d5b816-512.jpg"
    },
    {
      "name": "Baiastan Stalbekov",
      "initial": "B",
      "role": "Back-end\n(Full-stack & Accessibility)",
      "photo": "images/people/baiastan-9cc7116b.jpeg"
    },
    {
      "name": "Misha Tsoy",
      "initial": "M",
      "role": "Back-end\n(BLE & Indoor Navigation)",
      "photo": "images/people/misha-03ca3f75-512.jpg"
    },
    {
      "name": "Yestay Yessenbay",
      "initial": "Y",
      "role": "Back-end\n(Full-stack / DevOps)",
      "photo": "images/people/yestay-a67cd333.jpeg"
    }
  ],
  "problemCases": [
    {
      "src": "images/problems/new_button.jpg",
      "title": "버튼의 용도를 알 수 없다",
      "detail": "'장바구니 보기'이지만 '버튼'이라 읽힘",
      "alt": "장바구니 보기 버튼이 선택돼 있지만 VoiceOver 자막에는 버튼이라고 표시된 화면"
    },
    {
      "src": "images/problems/new_option.jpg",
      "title": "결제 수단을 고를 수 없다",
      "detail": "다른 옵션으로 넘어가지 않는 상황",
      "alt": "사용자가 스크린리더로 선택할 수 없다고 확인한 세 가지 결제 수단 화면"
    },
    {
      "src": "images/problems/new_waffle.png",
      "title": "지도에서 엉뚱한 안내가 나온다",
      "detail": "지도 화면이지만 스크린리더는 '와플'",
      "alt": "지도가 표시된 화면에서 스크린리더 자막이 와플이라고 나오는 실제 사례"
    }
  ],
  "feedback": [
    {
      "role": "이용 흐름과 접근성 / 응답 A, B 재구성",
      "quote": "스크린 리더로 이용하였을 때에도 앱의 필수 기능의 흐름이 매끄럽고 자연스러웠습니다.\n큰 글씨와 고대비의 보조 기능도 기존 주문 앱과 비교해 잘 갖춰져 있어, 전반적으로 접근성 측면에서 완성도가 높다고 느꼈습니다.",
      "emphasis": [
        {
          "text": "필수 기능의 흐름",
          "weight": 600
        },
        {
          "text": "큰 글씨와 고대비",
          "weight": 700
        },
        {
          "text": "완성도가 높다고",
          "weight": 600
        }
      ],
      "context": ""
    },
    {
      "role": "음성 검색 / 응답 B 문장 정리",
      "quote": "음성 검색 기능에서 인식된 결과 수정 기능이 제공되어,\n인식 결과를 바로잡을 수 있어 좋았습니다.",
      "emphasis": [
        {
          "text": "결과 수정 기능",
          "weight": 650
        },
        {
          "text": "바로잡을 수 있어",
          "weight": 650
        }
      ],
      "context": ""
    },
    {
      "role": "현장 활용 기대 / 응답 A 문장 정리",
      "quote": "키오스크 주문에 의존하는 매장에서 특히 유용할 것 같습니다.\n블루투스로 매장을 인식하고 선택하는 과정이 실제 상황에서 원활하게 작동하면\n실제 현장에서도 편리하게 이용할 수 있을 것 같습니다.",
      "emphasis": [
        {
          "text": "키오스크 주문",
          "weight": 650
        },
        {
          "text": "블루투스로 매장을 인식하고 선택",
          "weight": 650
        },
        {
          "text": "원활하게 작동하면",
          "weight": 600
        }
      ],
      "context": ""
    }
  ],
  "feedbackReview": {
    "status": "실제 사용자 의견",
    "followup": ""
  },
  "memories": [
    {
      "src": "images/team/29d2cfd47555.jpg",
      "label": "사진 01",
      "alt": "프로젝트 활동 사진 01",
      "width": 1682,
      "height": 842
    },
    {
      "src": "images/team/4281785d76ee.jpg",
      "label": "사진 02",
      "alt": "프로젝트 활동 사진 02",
      "width": 2823,
      "height": 3764
    },
    {
      "src": "images/team/8048b225bab7.jpg",
      "label": "사진 03",
      "alt": "프로젝트 활동 사진 03",
      "width": 3876,
      "height": 2907
    },
    {
      "src": "images/team/f937b87cdc58.jpg",
      "label": "사진 04",
      "alt": "프로젝트 활동 사진 04",
      "width": 4284,
      "height": 5712
    },
    {
      "src": "images/team/fcae7265bd42.jpg",
      "label": "사진 05",
      "alt": "프로젝트 활동 사진 05",
      "width": 4896,
      "height": 3672
    },
    {
      "src": "images/team/9b1d268f98e6.jpg",
      "label": "사진 06",
      "alt": "프로젝트 활동 사진 06",
      "width": 4269,
      "height": 4407
    },
    {
      "src": "images/team/d738d226e2b0.jpg",
      "label": "사진 07",
      "alt": "프로젝트 활동 사진 07",
      "width": 4284,
      "height": 5712
    },
    {
      "src": "images/team/717185d3ec0e.jpg",
      "label": "사진 08",
      "alt": "프로젝트 활동 사진 08",
      "width": 4280,
      "height": 4941
    },
    {
      "src": "images/team/043c1429142e.jpg",
      "label": "사진 09",
      "alt": "프로젝트 활동 사진 09",
      "width": 3312,
      "height": 1977
    },
    {
      "src": "images/team/352b6752808d.jpg",
      "label": "사진 10",
      "alt": "프로젝트 활동 사진 10",
      "width": 3024,
      "height": 4032
    },
    {
      "src": "images/team/d6cc5f3af66a.jpg",
      "label": "사진 11",
      "alt": "프로젝트 활동 사진 11",
      "width": 4032,
      "height": 3024
    },
    {
      "src": "images/team/bdabc7dbc5aa.jpg",
      "label": "사진 12",
      "alt": "프로젝트 활동 사진 12",
      "width": 1528,
      "height": 1216
    }
  ],
  "contrastData": [
    {
      "label": "S사",
      "values": [
        3.0985237102406287,
        3.0985237102406287,
        5.319610450258132,
        5.319610450258132,
        10.67626392908895,
        10.67626392908895,
        15.118793699076624,
        16.073181778821816,
        16.102191704447957,
        16.102191704447957,
        19.261973035868383,
        20.962166116928003,
        20.962166116928003,
        21
      ],
      "lowest": 3.0985237102406287,
      "q1": 5.319610450258132,
      "median": 15.59598773894922,
      "q3": 19.261973035868383,
      "highest": 21,
      "lowestRole": "주요 주문, 제출 버튼",
      "clusterNote": "",
      "mean": 13.126532881121012
    },
    {
      "label": "P사",
      "values": [
        2.605509626889686,
        2.605509626889686,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069,
        12.61189158088069
      ],
      "lowest": 2.605509626889686,
      "q1": 12.61189158088069,
      "median": 12.61189158088069,
      "q3": 12.61189158088069,
      "highest": 12.61189158088069,
      "lowestRole": "주요 주문, 제출 버튼",
      "clusterNote": "12개가 같은 값",
      "mean": 11.18240844459626
    },
    {
      "label": "갈지도 기본",
      "values": [
        7.999939088114981,
        7.999939088114981,
        7.999939088114981,
        7.999939088114981,
        8.023792771686663,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046,
        14.212926196599046
      ],
      "lowest": 7.999939088114981,
      "q1": 7.999939088114981,
      "median": 14.212926196599046,
      "q3": 14.212926196599046,
      "highest": 14.212926196599046,
      "lowestRole": "선택 탭, 옵션, 주요 버튼",
      "clusterNote": "",
      "mean": 11.995706063824143
    },
    {
      "label": "갈지도 고대비",
      "values": [
        15.010088434660965,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        18.733663902900595,
        21,
        21,
        21,
        21
      ],
      "lowest": 15.010088434660965,
      "q1": 18.733663902900595,
      "median": 18.733663902900595,
      "q3": 21,
      "highest": 21,
      "lowestRole": "장바구니 옵션 요약",
      "clusterNote": "",
      "mean": 19.115218825769023
    }
  ],
  "slides": [
    {
      "id": "cover",
      "kind": "cover",
      "title": "갈지도",
      "seconds": 0,
      "steps": 1,
      "subtitle": "갈 곳을 살피고,\n내 방식으로 주문하다.",
      "needs": []
    },
    {
      "id": "button",
      "kind": "word",
      "title": "버튼.",
      "seconds": 8,
      "steps": 1,
      "dark": true,
      "needs": []
    },
    {
      "id": "which-button",
      "kind": "which",
      "title": "무슨 버튼일까요?",
      "seconds": 14,
      "steps": 3,
      "needs": []
    },
    {
      "id": "field",
      "kind": "field",
      "title": "현장에서\n발견한 문제",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "situations",
      "kind": "situations",
      "title": "장애인분들이 겪고 있는 어려움",
      "seconds": 23,
      "steps": 2,
      "needs": []
    },
    {
      "id": "vertical",
      "kind": "vertical",
      "title": "GPS만으로는 부족한,\n도착 이후의 안내",
      "seconds": 22,
      "steps": 1,
      "needs": []
    },
    {
      "id": "screenreader",
      "kind": "screenreader",
      "title": "화면을 읽어주는\n스크린리더",
      "seconds": 20,
      "steps": 1,
      "needs": []
    },
    {
      "id": "information",
      "kind": "information",
      "title": "앱에서도 막히는\n메뉴 선택과 주문",
      "seconds": 23,
      "steps": 1,
      "needs": []
    },
    {
      "id": "connection",
      "kind": "connection",
      "title": "매장 선택과 접근에서,\n내 주문까지 이어지도록.",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "reveal",
      "kind": "reveal",
      "title": "이 흐름을 잇는,",
      "seconds": 17,
      "steps": 1,
      "needs": []
    },
    {
      "id": "identity",
      "kind": "identity",
      "title": "선택을 돕는 디자인",
      "seconds": 15,
      "steps": 1,
      "needs": []
    },
    {
      "id": "users",
      "kind": "users",
      "title": "핵심 사용자를 위한 접근성",
      "seconds": 17,
      "steps": 1,
      "needs": []
    },
    {
      "id": "onboarding",
      "kind": "onboarding",
      "title": "시작은 내 옵션대로,\n설정은 언제든 다시.",
      "seconds": 22,
      "steps": 1,
      "needs": []
    },
    {
      "id": "visit",
      "kind": "visit",
      "title": "매장 정보 탐색,\n글과 음성으로",
      "seconds": 22,
      "steps": 1,
      "needs": []
    },
    {
      "id": "voice-search",
      "kind": "voice-search",
      "title": "말로 찾는 매장,\n직접 다듬는 검색어",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "modes",
      "kind": "modes",
      "title": "같은 정보에,\n필요한 방식으로.",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "navigation",
      "kind": "navigation",
      "title": "매장까지 가는 길을\n글 내비게이션으로,",
      "seconds": 20,
      "steps": 1,
      "needs": []
    },
    {
      "id": "proximity",
      "kind": "proximity",
      "title": "매장 가까이에서는\n방향과 거리를.",
      "seconds": 22,
      "steps": 2,
      "needs": [],
      "fieldDemo": {
        "src": "videos/ble-field-demo.mp4",
        "poster": "images/demos/ble-field-demo-poster.jpg"
      }
    },
    {
      "id": "ble",
      "kind": "ble",
      "title": "비콘 신호로 가늠하는\n매장의 방향과 거리",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "floor-demo",
      "kind": "floor-demo",
      "dark": true,
      "title": "층이 다른 매장도,\n문제 없이.",
      "seconds": 24,
      "steps": 1,
      "needs": []
    },
    {
      "id": "choose",
      "kind": "choose",
      "title": "주문은 하던 대로, 접근성은 내게 맞는 대로.",
      "seconds": 27,
      "steps": 1,
      "needs": []
    },
    {
      "id": "delivery",
      "kind": "delivery",
      "title": "내 주문이\n잘 들어갔는지 확인.",
      "seconds": 21,
      "steps": 1,
      "needs": []
    },
    {
      "id": "favorites",
      "kind": "favorites",
      "title": "자주 가는 곳도,\n늘 고르는 메뉴도.",
      "seconds": 20,
      "steps": 1,
      "needs": []
    },
    {
      "id": "qa-method",
      "kind": "qa-method",
      "title": "링키지랩과 함께한 점검",
      "seconds": 0,
      "timingPending": true,
      "steps": 1,
      "environments": [
        "iOS",
        "Android"
      ],
      "formImages": [
        {
          "src": "images/qa/qa-form-intro.png",
          "alt": "갈지도 QA 검토 요청 구글폼의 제목과 점검 기간",
          "width": 1454,
          "height": 1386,
          "rect": {
            "x": 91,
            "y": 22,
            "w": 1280,
            "h": 224
          }
        },
        {
          "src": "images/qa/qa-form-evaluation.png",
          "alt": "스크린리더 이용 가능성과 편리성을 0점부터 10점까지 평가하는 구글폼 문항",
          "width": 1530,
          "height": 1382,
          "rect": {
            "x": 132,
            "y": 655,
            "w": 1278,
            "h": 675
          }
        }
      ],
      "tasks": [
        {
          "number": "01",
          "title": "매장 정보 확인",
          "body": "매장 찾기와 방문 조건 탐색",
          "check": "정보에 접근하고 순서대로 읽는가"
        },
        {
          "number": "02",
          "title": "메뉴와 옵션 선택",
          "body": "메뉴 고르기와 옵션 변경",
          "check": "이름과 선택 상태가 전달되는가"
        },
        {
          "number": "03",
          "title": "주문 내용 수정과 확인",
          "body": "수량과 옵션 수정 후 주문 확인",
          "check": "수정 결과와 초점을 놓치지 않는가"
        }
      ],
      "needs": []
    },
    {
      "id": "qa-improvement",
      "kind": "qa-improvement",
      "title": "QA로 다듬은 이용 경험",
      "seconds": 0,
      "steps": 1,
      "needs": [],
      "timingPending": true
    },
    {
      "id": "timing",
      "kind": "timing",
      "title": "약 7분 → 약 4분",
      "seconds": 18,
      "steps": 1,
      "needs": []
    },
    {
      "id": "contrast",
      "kind": "contrast",
      "dark": true,
      "title": "최저 대비비 비교",
      "seconds": 22,
      "steps": 1,
      "rows": [
        {
          "label": "S사",
          "values": [
            3.0985237102406287,
            3.0985237102406287,
            5.319610450258132,
            5.319610450258132,
            10.67626392908895,
            10.67626392908895,
            15.118793699076624,
            16.073181778821816,
            16.102191704447957,
            16.102191704447957,
            19.261973035868383,
            20.962166116928003,
            20.962166116928003,
            21
          ],
          "lowest": 3.0985237102406287,
          "q1": 5.319610450258132,
          "median": 15.59598773894922,
          "q3": 19.261973035868383,
          "highest": 21,
          "lowestRole": "주요 주문, 제출 버튼",
          "clusterNote": "",
          "mean": 13.126532881121012
        },
        {
          "label": "P사",
          "values": [
            2.605509626889686,
            2.605509626889686,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069,
            12.61189158088069
          ],
          "lowest": 2.605509626889686,
          "q1": 12.61189158088069,
          "median": 12.61189158088069,
          "q3": 12.61189158088069,
          "highest": 12.61189158088069,
          "lowestRole": "주요 주문, 제출 버튼",
          "clusterNote": "12개가 같은 값",
          "mean": 11.18240844459626
        },
        {
          "label": "갈지도 기본",
          "values": [
            7.999939088114981,
            7.999939088114981,
            7.999939088114981,
            7.999939088114981,
            8.023792771686663,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046,
            14.212926196599046
          ],
          "lowest": 7.999939088114981,
          "q1": 7.999939088114981,
          "median": 14.212926196599046,
          "q3": 14.212926196599046,
          "highest": 14.212926196599046,
          "lowestRole": "선택 탭, 옵션, 주요 버튼",
          "clusterNote": "",
          "mean": 11.995706063824143
        },
        {
          "label": "갈지도 고대비",
          "values": [
            15.010088434660965,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            18.733663902900595,
            21,
            21,
            21,
            21
          ],
          "lowest": 15.010088434660965,
          "q1": 18.733663902900595,
          "median": 18.733663902900595,
          "q3": 21,
          "highest": 21,
          "lowestRole": "장바구니 옵션 요약",
          "clusterNote": "",
          "mean": 19.115218825769023
        }
      ],
      "needs": []
    },
    {
      "id": "feedback",
      "kind": "feedback",
      "title": "사용하면서\n도움이 된 지점",
      "seconds": 21,
      "steps": 1,
      "needs": []
    },
    {
      "id": "expansion",
      "kind": "expansion",
      "title": "향후 방향성 및 앞으로의 계획",
      "seconds": 12,
      "steps": 1,
      "needs": []
    },
    {
      "id": "impact",
      "kind": "impact",
      "title": "갈지도가 만들어낼 나비효과",
      "seconds": 22,
      "steps": 1,
      "needs": []
    },
    {
      "id": "team",
      "kind": "team",
      "title": "갈지도를 만든 팀",
      "seconds": 12,
      "steps": 1,
      "needs": []
    },
    {
      "id": "thanks",
      "kind": "thanks",
      "title": "함께한 추억들",
      "seconds": 10,
      "steps": 1,
      "needs": []
    },
    {
      "id": "letter",
      "kind": "letter",
      "title": "링키지랩 사회혁신가님의 편지",
      "seconds": 18,
      "steps": 1,
      "paragraphs": [
        "GIST 여러분, 안녕하세요.",
        "한 학기를 마무리하며 결과물에 대한 평가가 아닌, 여러분과 함께한 사회혁신가로서 제 마음을 짧게 전하려 합니다.",
        "개인적으로는 ‘갈지도’라는 재치 있는 이름이 먼저 떠오릅니다. 서비스 이름 하나에도 세심하게 마음을 쓴 데서부터 여러분이 이 프로젝트에 기울인 정성을 느낄 수 있었습니다. 필드트립에서부터 열정적으로 팀을 이끌어 주신 팀장님과 한국어로 진행되는 어려운 환경에서도 적극적으로 참여해 주신 외국인 학생 팀원 여러분의 모습도 기억에 남습니다.",
        "또한 여러분이 공유해 주신 구체적인 설문 내용과 서비스 개발 과정에서도 팀의 전문성을 느낄 수 있었습니다. 그 과정에서 팀원 여러분이 기울인 노력은 물론, 바쁜 일정 속에서도 학생들을 지도해 주신 교수님과 카카오 멘토분들의 노고와 배려도 짐작할 수 있었습니다. 참여해 주신 구성원 여러분께 진심으로 감사드립니다.",
        "‘갈지도’를 살펴보면서, 필드트립에서 경험한 여러 가지를 놓치지 않고 서비스에 담아낸 여러분의 사려 깊음이 인상에 남았습니다. 시각장애인 사용자는 물론, 다양한 유형의 장애 사용자들에게도 실질적인 도움이 될 수 있는 훌륭한 서비스라고 생각합니다. 현장에서 접한 경험 하나하나를 소중히 여긴 여러분의 태도를 결과물에서 볼 수 있어, 필드트립을 진행한 입장에서 보람을 느꼈습니다.",
        "끝으로 한 학기 동안 여러분께 접근성을 소개할 수 있어 뜻깊었습니다. 저 역시 ‘갈지도’를 통해 여러분의 시선으로 접근성을 다시 바라볼 수 있었습니다. 앞으로 각자의 자리에서 접근성 문제를 비롯한 다양한 사회문제를 마주할 때에도, 이번에 보여 주신 진심 어린 태도로 현장의 경험을 소중히 여겨 주시길 바랍니다. 그런 태도를 지닌 여러분이기에 앞으로도 기술을 통해 여러 사회문제를 해결해 나가시리라 기대합니다. GIST팀 여러분, 한 학기 동안 함께해 주셔서 감사합니다."
      ],
      "needs": []
    },
    {
      "id": "closing",
      "kind": "closing",
      "title": "방문 전 확인부터,\n내가 고른 주문까지.",
      "seconds": 8,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-stack",
      "title": "어떤 기술로 연결했나요?",
      "lead": "앱, 서버, 현장 비콘이 하나의 방문, 주문 흐름을 나눠 맡습니다.",
      "cards": [
        {
          "icon": "phone",
          "title": "사용자 앱",
          "body": "Expo / React Native\nTypeScript / Expo Router\n\niOS / Android / 웹을 위한\n공통 화면과 상태 관리"
        },
        {
          "icon": "server",
          "title": "서버와 데이터",
          "body": "FastAPI / SQLAlchemy\nHTTP + WebSocket\n\n가격, 재고, 주문 상태를 서버에서\n확인하고 직원 화면과 동기화"
        },
        {
          "icon": "pin",
          "title": "현장 장치",
          "body": "XIAO ESP32-C3 / NimBLE\n키오스크 보드 + 위치 보드 2개\n\n설치 좌표와 기준 방향을 보정해\n근접, 방향 안내에 활용"
        }
      ],
      "caution": "배포 문서의 DB 예시는 SQLite이며 PostgreSQL도 테스트합니다. BLE 수신 환경은 부록 3에서 구분합니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 1,
      "seconds": 0,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-position",
      "title": "세 비콘으로 방향을 어떻게 계산하나요?",
      "lead": "설치 좌표와 보정한 신호로 위치를 추정한 뒤, 사용자 기준의 방향으로 바꿉니다.",
      "cards": [
        {
          "icon": "store",
          "title": "설치와 보정",
          "body": "키오스크를 (0, 0)으로 두고\n세 보드의 설치 좌표를 등록\n\n각 보드의 1m 신호 세기와\n기준 방향을 미리 보정"
        },
        {
          "icon": "pin",
          "title": "신호로 위치 추정",
          "body": "20cm 간격의 후보 좌표마다\n예상 RSSI와 실제 신호를 비교\n\n오차가 작은 후보에 가중치를 줘\n위치와 불확실성을 계산"
        },
        {
          "icon": "arrow",
          "title": "상대 방향으로 변환",
          "body": "위치에서 키오스크 방향 계산\n기준 방향을 실제 방위로 변환\n\n나침반 또는 이동 방향과 비교해\n사용자 기준의 화살표로 전달"
        }
      ],
      "caution": "20cm는 계산 격자의 간격이며, 실제 위치 오차가 20cm라는 뜻은 아닙니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 2,
      "seconds": 0,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-accuracy",
      "title": "층 판단과 위치 오차의 기준은?",
      "lead": "층별 보드 집합을 비교하되, 신호의 변동과 수신 환경을 함께 고려합니다.",
      "cards": [
        {
          "icon": "elevator",
          "title": "층 판단의 흔들림 완화",
          "body": "매장 ID별 보드 집합과\n등록된 층 정보를 연결\n\n다른 층의 신호가 6dB 이상\n강한 상태가 3초 이어지면 전환"
        },
        {
          "icon": "pin",
          "title": "정확도 수치의 조건",
          "body": "문서의 시뮬레이션 기준\n삼각형 안 위치 약 1m\n방향 약 5–15°\n\n현장 전체의 오차 보증값은 아님"
        },
        {
          "icon": "eye",
          "title": "불확실하면 안내 축소",
          "body": "신호가 오래되거나 추정이\n불확실하면 방향 화살표를 제한\n\n3개 보드가 부족하면\n단일 보드 거리 안내로 축소"
        }
      ],
      "caution": "확인한 개발 브랜치의 BLE 수신은 Android Chrome 실험 기능 경로입니다. 네이티브 통합, 실기기 범위는 추가 확인 대상입니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 3,
      "seconds": 0,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-orders",
      "title": "연결이 끊기거나 주문이 중복된다면?",
      "lead": "주문 결과가 불명확할 때 새 주문을 만들기보다, 같은 요청의 결과를 먼저 확인합니다.",
      "cards": [
        {
          "icon": "menu",
          "title": "금액과 중복 확인",
          "body": "서버가 가격, 옵션, 재고를 확인\n견적이 달라지면 다시 검토\n\n동일한 요청 식별자를 사용해\n재전송의 중복 생성을 방지"
        },
        {
          "icon": "link",
          "title": "연결 복구와 상태",
          "body": "전송 전 요청 내용을 저장\n재접속하면 서버 상태를 재조회\n\n주문 접수, 준비, 완료 상태와\n직원의 도움 확인을 구분"
        },
        {
          "icon": "store",
          "title": "결제와 취소 범위",
          "body": "실제 결제는 카운터/키오스크\n온라인 결제는 별도 연동 대상\n\n고객 취소는 직원 수락 전\n카드, 간편결제 시연은 모의 결제"
        }
      ],
      "caution": "서버에 요청이 기록된 것과 직원이 확인한 것은 다릅니다. 오프라인 주문 완료나 결제 승인을 보장하지 않습니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 4,
      "seconds": 0,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-data",
      "title": "접근성 정보는 얼마나 믿을 수 있나요?",
      "lead": "등록된 매장 정보와 외부 기록을 구분하고, 모르는 정보는 모른다고 표시합니다.",
      "cards": [
        {
          "icon": "list",
          "title": "정보의 출처 구분",
          "body": "등록 매장의 층, 출입구 정보와\n공공 접근성 데이터 등을 사용\n\n주변 시설 기록에는\n출처, 기준일, 제공 범위를 표시"
        },
        {
          "icon": "search",
          "title": "빈 데이터의 의미",
          "body": "미확인과 시설 부재를 구분\n조회 실패와 검색 결과 없음도 구분\n\n기록이 없다고 해서\n시설이 없다고 단정하지 않음"
        },
        {
          "icon": "clock",
          "title": "운영 중 갱신 과제",
          "body": "매장 정보와 동선은\n실제 방문 조건에 맞춰 확인 필요\n\n갱신 주기, 검수 책임, 신고 처리는\n파일럿에서 구체화할 운영 과제"
        }
      ],
      "caution": "과거 시설 기록은 현재 작동 상태나 안전한 이동 경로를 인증하지 않습니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 5,
      "seconds": 0,
      "steps": 1,
      "needs": []
    },
    {
      "id": "appendix-pilot",
      "title": "매장 도입에는 무엇이 필요한가요?",
      "lead": "장치 설치뿐 아니라 매장 데이터, 직원 운영, 권한과 현장 검증까지 함께 준비해야 합니다.",
      "cards": [
        {
          "icon": "store",
          "title": "매장과 직원 준비",
          "body": "실제 메뉴, 가격, 접근 정보 확인\n주문을 받을 직원 단말 구성\n\n일반 주문에 BLE는 필수 아님\n정밀 접근은 보드 설치와 보정"
        },
        {
          "icon": "phone",
          "title": "권한과 데이터 관리",
          "body": "익명 기기 토큰으로 주문 구분\n주문 이력은 기기 소유 범위로 제한\n\n위치, 마이크, BLE 권한과\n재설치, 기기 변경 흐름 확인 필요"
        },
        {
          "icon": "server",
          "title": "파일럿 이후 확장",
          "body": "메뉴, 정보 편집 운영 보완\n온라인 결제, 푸시 알림 별도 연동\n\n다중 서버는 이벤트 전달망 필요\n설치비, 유지비, 수익모델은 미확정"
        }
      ],
      "caution": "운영 비용이나 사업 성과의 수치는 산정하지 않았습니다. 개인정보 보관, 삭제 정책도 운영 전에 확정해야 합니다.",
      "kind": "appendix",
      "appendix": true,
      "appendixNumber": 6,
      "seconds": 0,
      "steps": 1,
      "needs": []
    }
  ],
  "archivedSlides": [],
  "situations": {
    "anchors": [
      5.2,
      8.6
    ],
    "starts": [
      5.4
    ]
  },
  "qaReview": {
    "checkedAt": "2026-12-09",
    "environment": "dev.galjido.shop",
    "deployment": "https://dev.galjido.shop/_expo/static/js/web/__common-54622207c5777d7b16cf1237e0b23c61.js",
    "cases": [
      {
        "id": "large-search",
        "title": "큰 글씨 검색 안내",
        "before": "검색 안내 문구가\n말줄임으로 표시",
        "crops": [
          {
            "src": "images/qa/search-truncated-before.png",
            "alt": "수정 전 검색창에서 매장 또는 메뉴 검색 문구가 말줄임표로 잘린 화면",
            "width": 1044,
            "height": 198,
            "rect": {
              "x": 0,
              "y": 0,
              "w": 1044,
              "h": 198
            }
          }
        ],
        "afterCrops": [
          {
            "src": "images/qa/search-wrapped-after.jpg",
            "alt": "수정 후 검색창에서 매장 또는 메뉴 검색 문구가 두 줄로 모두 보이는 화면",
            "width": 1206,
            "height": 350,
            "rect": {
              "x": 0,
              "y": 0,
              "w": 1206,
              "h": 350
            }
          }
        ],
        "change": "큰 글씨의 검색 안내가\n줄바꿈으로 모두 표시",
        "benefit": "글자 크기에 맞춰 검색창의 용도 전달"
      },
      {
        "id": "saved-menu",
        "title": "저장 상태 음성 안내",
        "before": "화면은 ‘저장 해제’,\n음성은 ‘저장’",
        "crops": [
          {
            "src": "images/qa/menu-save-before.jpg",
            "label": "화면",
            "alt": "메뉴 저장 해제로 표시된 QA 당시 버튼",
            "width": 945,
            "height": 2048,
            "rect": {
              "x": 95,
              "y": 823,
              "w": 309,
              "h": 70
            }
          },
          {
            "src": "images/qa/menu-save-before.jpg",
            "label": "음성 자막",
            "alt": "같은 버튼을 메뉴 저장으로 안내한 QA 당시 스크린리더 자막",
            "width": 945,
            "height": 2048,
            "rect": {
              "x": 489,
              "y": 1962,
              "w": 113,
              "h": 37
            }
          }
        ],
        "afterCrops": [
          {
            "src": "images/qa/menu-save-resolved.png",
            "label": "화면",
            "alt": "수정 후 메뉴 저장 해제로 표시된 현재 개발 앱 버튼",
            "width": 1206,
            "height": 2622,
            "rect": {
              "x": 110,
              "y": 1275,
              "w": 430,
              "h": 90
            }
          },
          {
            "src": "images/qa/menu-save-resolved.png",
            "label": "음성 자막",
            "alt": "수정 후 메뉴 저장 해제라고 표시된 스크린리더 자막",
            "width": 1206,
            "height": 2622,
            "rect": {
              "x": 584,
              "y": 2534,
              "w": 218,
              "h": 42
            }
          }
        ],
        "change": "저장과 해제 상태에 맞춰\n화면 문구와 음성 안내를\n함께 변경",
        "benefit": "다시 누르면 무엇이 바뀌는지 전달"
      }
    ]
  },
  "timingReview": {
    "pendingIds": [
      "qa-method",
      "qa-improvement"
    ],
    "preserveExisting": true
  },
  "rehearsalTargetSeconds": 600,
  "rehearsalReserveSeconds": 30,
  "mainSlideCount": 34,
  "appendixCount": 6
};
