window.PUOJ_SOLUTIONS={
  "sum": {
    "desc": "Đọc A, B, in tổng. Mỗi số thuộc miền int 32-bit.",
    "pseudo": "Đọc A,B → in A+B",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    scanf(\"%lld%lld\", &a, &b);\n    printf(\"%lld\\n\", a + b);\n    return 0;\n}\n",
    "tests": [
      [
        "3\n4",
        "7"
      ],
      [
        "2147483647\n2147483647",
        "4294967294"
      ]
    ],
    "note": "O(1) thời gian và bộ nhớ. long long tránh tràn số khi cộng hai số int.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << a + b << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "del": {
    "desc": "Đọc n, v và n phần tử; xóa phần tử thứ v (1-based).",
    "pseudo": "pos=v−1; dịch A[i+1] sang A[i] từ pos; giảm n; in.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, v;\n    static int a[100005];\n    scanf(\"%d%d\", &n, &v);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    for (int i = v - 1; i < n - 1; i++)\n        a[i] = a[i + 1];\n    n--;\n    for (int i = 0; i < n; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "5 2\n1 2 3 4 5",
        "1 3 4 5"
      ],
      [
        "1 1\n6",
        ""
      ]
    ],
    "note": "O(n) thời gian, O(1) bộ nhớ phụ ngoài mảng. Dịch trái từ vị trí v-1; không truy cập a[n].",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, v;\n    static int a[100005];\n    cin >> n >> v;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    for (int i = v - 1; i < n - 1; i++)\n        a[i] = a[i + 1];\n    n--;\n    for (int i = 0; i < n; i++) {\n        if (i > 0) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "cnt": {
    "desc": "Đọc n,u; đếm số lần u xuất hiện trong n số.",
    "pseudo": "count=0; đọc từng x; nếu x=u thì tăng count; in.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, u, x, count = 0;\n    scanf(\"%d%d\", &n, &u);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (x == u) {\n            count++;\n        }\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n",
    "tests": [
      [
        "5 2\n2 2 9 3 1",
        "2"
      ],
      [
        "0 5",
        "0"
      ]
    ],
    "note": "Không cần lưu mảng; O(n) thời gian, O(1) bộ nhớ.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, u, x, count = 0;\n    cin >> n >> u;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        if (x == u) {\n            count++;\n        }\n    }\n    cout << count << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "word": {
    "desc": "Đọc dòng S và từ X; đếm từ bằng X, phân biệt hoa thường. Không dùng hàm tách từ.",
    "pseudo": "Duyệt từng ký tự; tại dấu cách hoặc cuối dòng, so sánh độ dài và ký tự của từ với X.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    static char s[100005], x[100005];\n    if (!fgets(s, sizeof(s), stdin))\n        return 0;\n    if (scanf(\"%100000s\", x) != 1)\n        return 0;\n    int len = 0;\n    while (x[len])\n        len++;\n    int start = 0, count = 0;\n    for (int i = 0;; i++) {\n        char ch = s[i];\n        if (ch == ' ' || ch == '\\n' || ch == '\\r' || ch == 0) {\n            if (i - start == len) {\n                int k = 0;\n                while (k < len && s[start + k] == x[k])\n                    k++;\n                if (k == len)\n                    count++;\n            }\n            start = i + 1;\n            if (ch != ' ')\n                break;\n        }\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n",
    "tests": [
      [
        "Phenikaa School of Computing! Welcome to Phenikaa University!\nPhenikaa",
        "2"
      ],
      [
        "aa a aa\n a",
        "1"
      ]
    ],
    "note": "Test thứ hai có khoảng trắng trước từ X, scanf bỏ qua; đề gốc không có dấu cách trong X.",
    "cpp": "#include <cstdio>\n\nint main() {\n    static char s[100005], x[100005];\n    if (!fgets(s, sizeof(s), stdin))\n        return 0;\n    if (scanf(\"%100000s\", x) != 1)\n        return 0;\n    int len = 0;\n    while (x[len])\n        len++;\n    int start = 0, count = 0;\n    for (int i = 0;; i++) {\n        char ch = s[i];\n        if (ch == ' ' || ch == '\\n' || ch == '\\r' || ch == 0) {\n            if (i - start == len) {\n                int k = 0;\n                while (k < len && s[start + k] == x[k])\n                    k++;\n                if (k == len)\n                    count++;\n            }\n            start = i + 1;\n            if (ch != ' ')\n                break;\n        }\n    }\n    printf(\"%d\\n\", count);\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "prime": {
    "desc": "Đọc n (1..10^6), in YES nếu nguyên tố, NO nếu không.",
    "pseudo": "Nếu n<2: NO; thử ước i từ 2 đến căn n; có ước: NO; hết: YES.",
    "code": "#include <stdio.h>\n\nint isPrime(int n) {\n    if (n < 2) return 0;\n    if (n == 2) return 1;\n    if (n % 2 == 0) return 0;\n\n    for (int i = 3; i <= n / i; i += 2) {\n        if (n % i == 0) return 0;\n    }\n    return 1;\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    if (isPrime(n))\n        printf(\"YES\\n\");\n    else\n        printf(\"NO\\n\");\n    return 0;\n}\n",
    "tests": [
      [
        "8",
        "NO"
      ],
      [
        "1",
        "NO"
      ],
      [
        "97",
        "YES"
      ]
    ],
    "note": "O(√n), O(1) bộ nhớ. Bỏ qua các ước chẵn sau khi xử lý số 2; i <= n/i tránh tràn số.",
    "cpp": "#include <iostream>\nusing namespace std;\n\nbool isPrime(int n) {\n    if (n < 2) return false;\n    if (n == 2) return true;\n    if (n % 2 == 0) return false;\n\n    for (int i = 3; i <= n / i; i += 2) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    int n;\n    cin >> n;\n    if (isPrime(n))\n        cout << \"YES\\n\";\n    else\n        cout << \"NO\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "square": {
    "desc": "Đếm các bộ 4 điểm phân biệt tạo hình vuông, N≤50.",
    "pseudo": "Duyệt bộ 4 điểm; tính 6 khoảng cách bình phương; sắp xếp 6 số bằng vòng lặp; kiểm tra bốn cạnh bằng nhau và hai đường chéo bằng 2 lần cạnh.",
    "code": "#include <stdio.h>\n\nint x[50], y[50];\nint dist(int a, int b) {\n    int dx = x[a] - x[b], dy = y[a] - y[b];\n    return dx * dx + dy * dy;\n}\n\nint main(void) {\n    int n;\n    long long count = 0;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d%d\", &x[i], &y[i]);\n    for (int i = 0; i < n; i++)\n        for (int j = i + 1; j < n; j++)\n            for (int k = j + 1; k < n; k++)\n                for (int l = k + 1; l < n; l++) {\n                    int d[6] = {dist(i, j), dist(i, k), dist(i, l), dist(j, k), dist(j, l), dist(k, l)};\n                    for (int a = 0; a < 5; a++)\n                        for (int b = a + 1; b < 6; b++)\n                            if (d[a] > d[b]) {\n                                int t = d[a];\n                                d[a] = d[b];\n                                d[b] = t;\n                            }\n                    if (d[0] > 0 && d[0] == d[3] && d[4] == d[5] && d[4] == 2 * d[0])\n                        count++;\n                }\n    printf(\"%lld\\n\", count);\n    return 0;\n}\n",
    "tests": [
      [
        "4\n0 0\n1 0\n0 1\n1 1",
        "1"
      ],
      [
        "4\n0 0\n2 0\n0 1\n2 1",
        "0"
      ]
    ],
    "note": "Tính bình phương, không dùng số thực. O(n^4), N≤50.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint x[50], y[50];\nint dist(int a, int b) {\n    int dx = x[a] - x[b], dy = y[a] - y[b];\n    return dx * dx + dy * dy;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long count = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> x[i] >> y[i];\n    for (int i = 0; i < n; i++)\n        for (int j = i + 1; j < n; j++)\n            for (int k = j + 1; k < n; k++)\n                for (int l = k + 1; l < n; l++) {\n                    int d[6] = {dist(i, j), dist(i, k), dist(i, l), dist(j, k), dist(j, l), dist(k, l)};\n                    for (int a = 0; a < 5; a++)\n                        for (int b = a + 1; b < 6; b++)\n                            if (d[a] > d[b]) {\n                                int t = d[a];\n                                d[a] = d[b];\n                                d[b] = t;\n                            }\n                    if (d[0] > 0 && d[0] == d[3] && d[4] == d[5] && d[4] == 2 * d[0])\n                        count++;\n                }\n    cout << count << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "head": {
    "desc": "Từ danh sách rỗng, thêm n số vào đầu và in từ đầu đến cuối.",
    "pseudo": "Tạo node → p.next=head → head=p.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4\n2 6 7 9",
        "9 7 6 2"
      ]
    ],
    "note": "O(n). Giữ nguyên danh sách bằng cách nối trước đổi head.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "tail": {
    "desc": "Thêm lần lượt n số vào cuối DSLK đơn.",
    "pseudo": "Tạo node; nếu rỗng head=tail=p; nếu không tail.next=p và tail=p.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        if (head == NULL)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4\n2 1 5 9",
        "2 1 5 9"
      ],
      [
        "0",
        ""
      ]
    ],
    "note": "Giữ tail giúp O(n) tổng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        if (head == nullptr)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "mid": {
    "desc": "Mỗi truy vấn a,b: thêm a sau node đầu tiên có data=b, nếu không thấy b thì thêm đầu.",
    "pseudo": "Tìm b từ head; nếu thấy nối p sau node đó; nếu không nối p vào đầu.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, a, b;\n    Node* head = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d%d\", &a, &b);\n        Node* q = head;\n        while (q != NULL && q->data != b)\n            q = q->next;\n        Node* p = createNode(a);\n        if (q != NULL) {\n            p->next = q->next;\n            q->next = p;\n        }\n        else {\n            p->next = head;\n            head = p;\n        }\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4\n2 5\n6 2\n7 3\n9 7",
        "7 9 2 6"
      ],
      [
        "0",
        ""
      ]
    ],
    "note": "Khác slide: không tìm thấy b vẫn thêm đầu. O(n²) xấu nhất.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, a, b;\n    Node* head = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> a >> b;\n        Node* q = head;\n        while (q != nullptr && q->data != b)\n            q = q->next;\n        Node* p = createNode(a);\n        if (q != nullptr) {\n            p->next = q->next;\n            q->next = p;\n        }\n        else {\n            p->next = head;\n            head = p;\n        }\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "dh": {
    "desc": "Thêm đầu n số rồi xóa đầu m lần.",
    "pseudo": "Lặp m lần: lưu head cũ, đổi head, free node cũ.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, m, x;\n    Node* head = NULL;\n    scanf(\"%d%d\", &n, &m);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    while (m-- > 0 && head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4 2\n2 6 7 9",
        "6 2"
      ],
      [
        "1 1\n8",
        ""
      ]
    ],
    "note": "O(n+m).",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, x;\n    Node* head = nullptr;\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    while (m-- > 0 && head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "dt": {
    "desc": "Thêm đầu n số rồi xóa m node cuối.",
    "pseudo": "Giữ n−m node đầu, cắt next của node cuối còn lại, giải phóng phần đuôi.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, m, x;\n    Node* head = NULL;\n    scanf(\"%d%d\", &n, &m);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    int keep = n - m;\n    if (keep < 0)\n        keep = 0;\n    Node* p = head;\n    if (keep == 0)\n        head = NULL;\n    else {\n        for (int i = 1; i < keep; i++)\n            p = p->next;\n        Node* q = p->next;\n        p->next = NULL;\n        p = q;\n    }\n    while (p) {\n        Node* q = p;\n        p = p->next;\n        free(q);\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4 2\n2 6 7 9",
        "9 7"
      ],
      [
        "1 1\n5",
        ""
      ]
    ],
    "note": "Cắt một lần thay vì duyệt lại m lần, O(n).",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, x;\n    Node* head = nullptr;\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    int keep = n - m;\n    if (keep < 0)\n        keep = 0;\n    Node* p = head;\n    if (keep == 0)\n        head = nullptr;\n    else {\n        for (int i = 1; i < keep; i++)\n            p = p->next;\n        Node* q = p->next;\n        p->next = nullptr;\n        p = q;\n    }\n    while (p) {\n        Node* q = p;\n        p = p->next;\n        delete q;\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "dm": {
    "desc": "Thêm đầu n số; mỗi b xóa node đứng ngay sau node có giá trị b (nếu có).",
    "pseudo": "Tìm b; nếu node tồn tại và có next, lưu next rồi nối bỏ qua và giải phóng.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n}\n\nint main(void) {\n    int n, m, x;\n    Node* head = NULL;\n    scanf(\"%d%d\", &n, &m);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    for (int i = 0; i < m; i++) {\n        scanf(\"%d\", &x);\n        Node* p = head;\n        while (p && p->data != x)\n            p = p->next;\n        if (p && p->next) {\n            Node* q = p->next;\n            p->next = q->next;\n            free(q);\n        }\n    }\n    printList(head);\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4 2\n8 4 1 9\n8 1",
        "9 1 8"
      ]
    ],
    "note": "Nếu b ở cuối/không tồn tại thì bỏ qua. Không dereference NULL.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nvoid printList(Node* head) {\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, x;\n    Node* head = nullptr;\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n    }\n    for (int i = 0; i < m; i++) {\n        cin >> x;\n        Node* p = head;\n        while (p && p->data != x)\n            p = p->next;\n        if (p && p->next) {\n            Node* q = p->next;\n            p->next = q->next;\n            delete q;\n        }\n    }\n    printList(head);\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "rt": {
    "desc": "Thêm cuối n số vào DSLK vòng rỗng.",
    "pseudo": "Dùng tail; p.next=head; tail.next=p; cập nhật tail.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        if (head == NULL) {\n            head = tail = p;\n            p->next = p;\n        }\n        else {\n            p->next = head;\n            tail->next = p;\n            tail = p;\n        }\n    }\n    if (head != NULL) {\n        tail->next = NULL;\n        for (Node* p = head; p != NULL; p = p->next)\n            printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n        while (head != NULL) {\n            Node* p = head;\n            head = head->next;\n            free(p);\n        }\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n2 6 7 9",
        "2 6 7 9"
      ]
    ],
    "note": "Cắt vòng trước khi giải phóng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        if (head == nullptr) {\n            head = tail = p;\n            p->next = p;\n        }\n        else {\n            p->next = head;\n            tail->next = p;\n            tail = p;\n        }\n    }\n    if (head != nullptr) {\n        tail->next = nullptr;\n        for (Node* p = head; p != nullptr; p = p->next) {\n            if (p != head) {\n                cout << ' ';\n            }\n            cout << p->data;\n        }\n        while (head != nullptr) {\n            Node* p = head;\n            head = head->next;\n            delete p;\n        }\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "rdh": {
    "desc": "Thêm đầu n số vào DSLK vòng, xóa đầu m lần.",
    "pseudo": "Dùng tail để cập nhật vòng O(1). Nếu chỉ còn một node, đặt head=tail=NULL.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, m, x;\n    Node* head = NULL, *tail = NULL;\n    scanf(\"%d%d\", &n, &m);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        if (head == NULL) {\n            head = tail = p;\n            p->next = p;\n        }\n        else {\n            p->next = head;\n            head = p;\n            tail->next = head;\n        }\n    }\n    while (m-- > 0 && head != NULL) {\n        Node* p = head;\n        if (head == tail)\n            head = tail = NULL;\n        else {\n            head = head->next;\n            tail->next = head;\n        }\n        free(p);\n    }\n    if (head != NULL) {\n        tail->next = NULL;\n        for (Node* p = head; p != NULL; p = p->next)\n            printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n        while (head != NULL) {\n            Node* p = head;\n            head = head->next;\n            free(p);\n        }\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "5 2\n2 6 7 9 8",
        "7 6 2"
      ]
    ],
    "note": "O(n+m); nhớ cập nhật tail.next.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, x;\n    Node* head = nullptr, *tail = nullptr;\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        if (head == nullptr) {\n            head = tail = p;\n            p->next = p;\n        }\n        else {\n            p->next = head;\n            head = p;\n            tail->next = head;\n        }\n    }\n    while (m-- > 0 && head != nullptr) {\n        Node* p = head;\n        if (head == tail)\n            head = tail = nullptr;\n        else {\n            head = head->next;\n            tail->next = head;\n        }\n        delete p;\n    }\n    if (head != nullptr) {\n        tail->next = nullptr;\n        for (Node* p = head; p != nullptr; p = p->next) {\n            if (p != head) {\n                cout << ' ';\n            }\n            cout << p->data;\n        }\n        while (head != nullptr) {\n            Node* p = head;\n            head = head->next;\n            delete p;\n        }\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "post": {
    "desc": "Cây nhị phân lưu mảng 0-based; -1 là node rỗng. In hậu thứ tự.",
    "pseudo": "Nếu ngoài mảng hoặc -1: return; duyệt trái; phải; in gốc.",
    "code": "#include <stdio.h>\n\nstatic int a[100005];\nvoid postOrder(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    postOrder(B, max_index, 2 * pos + 1);\n    postOrder(B, max_index, 2 * pos + 2);\n    printf(\"%d \", B[pos]);\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    postOrder(a, n, 0);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n1 4 -1 5",
        "5 4 1"
      ]
    ],
    "note": "O(n). max_index ở đây là độ dài (cận trên loại trừ), không phải chỉ số cuối.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic int a[100005];\nvoid postOrder(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    postOrder(B, max_index, 2 * pos + 1);\n    postOrder(B, max_index, 2 * pos + 2);\n    cout << B[pos] << \" \";\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    postOrder(a, n, 0);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "finalpost": {
    "desc": "Câu 2: điền thân hàm postOrder và lời gọi còn thiếu trong khung đề.",
    "pseudo": "Duyệt trái → phải → gốc.",
    "code": "#include <stdio.h>\n\nstatic int a[100005];\nvoid postOrder(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    postOrder(B, max_index, 2 * pos + 1);\n    postOrder(B, max_index, 2 * pos + 2);\n    printf(\"%d \", B[pos]);\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    postOrder(a, n, 0);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n1 4 -1 5",
        "5 4 1"
      ]
    ],
    "note": "Bản chạy độc lập để học; khi thi giữ nguyên khung đề. Trong main thêm postOrder(A,n,0); trước return; thân hàm kiểm tra pos>=max_index.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic int a[100005];\nvoid postOrder(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    postOrder(B, max_index, 2 * pos + 1);\n    postOrder(B, max_index, 2 * pos + 2);\n    cout << B[pos] << \" \";\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    postOrder(a, n, 0);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "bi": {
    "desc": "Chèn n số vào BST, bỏ giá trị trùng và in tiền thứ tự.",
    "pseudo": "Duyệt đến vị trí trống bằng so sánh; nếu bằng thì bỏ qua. Preorder: gốc, trái, phải.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = NULL;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        printf(\"%d \", p->data);\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nint main(void) {\n    int n, x;\n    Node* root = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        root = insert(root, x);\n    }\n    preorder(root);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n4 3 1 9",
        "4 3 1 9"
      ],
      [
        "5\n4 4 2 6 2",
        "4 2 6"
      ]
    ],
    "note": "Chèn thường O(nh), xấu nhất O(n²) nếu cây lệch. Chưa xác minh AC giới hạn lớn; cần tối ưu nếu TLE.",
    "cpp": "#include <iostream>\n#include <cstdlib>\n\nusing namespace std;\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = new Node;\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = nullptr;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        cout << p->data << \" \";\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* root = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        root = insert(root, x);\n    }\n    preorder(root);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "finalbst": {
    "desc": "Câu 3: hoàn thiện chương trình chèn BST không trùng và in preorder.",
    "pseudo": "Thêm hàm insert, preorder; gọi root=insert(root,data) trong for, preorder(root) sau for.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = NULL;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        printf(\"%d \", p->data);\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nint main(void) {\n    int n, x;\n    Node* root = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        root = insert(root, x);\n    }\n    preorder(root);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n4 3 1 9",
        "4 3 1 9"
      ]
    ],
    "note": "Bản độc lập để học, khi thi giữ nguyên khung đề. BST lệch có thể O(n²); chưa AC. Phiên bản thi cần giữ nguyên code createNode và các phần đã cho.",
    "cpp": "#include <iostream>\n#include <cstdlib>\n\nusing namespace std;\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = new Node;\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = nullptr;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        cout << p->data << \" \";\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* root = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        root = insert(root, x);\n    }\n    preorder(root);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "belt": {
    "desc": "Câu 4: băng truyền tối đa 10 sản phẩm A-Z; thêm đầu và nếu đầy bỏ cuối; bắt buộc DSLK đơn.",
    "pseudo": "Mỗi ký tự: thêm đầu, tăng count; nếu count>10 tìm áp cuối và xóa cuối; in từ đầu.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, count = 0;\n    char x;\n    Node* head = NULL;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\" %c\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        count++;\n        if (count > 10) {\n            Node* q = head;\n            while (q->next->next)\n                q = q->next;\n            free(q->next);\n            q->next = NULL;\n            count--;\n        }\n    }\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%c\", p == head ? \"\" : \" \", (char) p->data);\n    puts(\"\");\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "14\nA B C D E F G H I J K L M N",
        "N M L K J I H G F E"
      ]
    ],
    "note": "O(n) thời gian, O(1) bộ nhớ vì danh sách chứa tối đa 10 sản phẩm. C++ cin >> x bỏ qua khoảng trắng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, count = 0;\n    char x;\n    Node* head = nullptr;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        count++;\n        if (count > 10) {\n            Node* q = head;\n            while (q->next->next)\n                q = q->next;\n            delete q->next;\n            q->next = nullptr;\n            count--;\n        }\n    }\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << ((char) p->data);\n    }\n    cout << '\\n';\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "adler": {
    "desc": "Đọc n chuỗi không có khoảng trắng, mỗi chuỗi ≤100 ký tự. Tính Adler-32 cho từng chuỗi.",
    "pseudo": "a=1,b=0; cập nhật mod 65521 theo từng byte; in (b<<16)|a.",
    "code": "#include <stdio.h>\n\nunsigned long adler(const char* s) {\n    unsigned long a = 1, b = 0;\n    for (int i = 0; s[i]; i++) {\n        a = (a + (unsigned char) s[i]) % 65521;\n        b = (b + a) % 65521;\n    }\n    return (b << 16) | a;\n}\n\nint main(void) {\n    int n;\n    char s[101];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%100s\", s);\n        printf(\"%s%lu\", i ? \" \" : \"\", adler(s));\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\ntoi\nkhong\nbiet\ngi",
        "44433741 105644568 67436965 20512977"
      ]
    ],
    "note": "Dùng unsigned, không nhầm biểu thức ghép hai phần 16-bit.",
    "cpp": "#include <cstdio>\n\nunsigned long adler(const char* s) {\n    unsigned long a = 1, b = 0;\n    for (int i = 0; s[i]; i++) {\n        a = (a + (unsigned char) s[i]) % 65521;\n        b = (b + a) % 65521;\n    }\n    return (b << 16) | a;\n}\n\nint main() {\n    int n;\n    char s[101];\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%100s\", s);\n        printf(\"%s%lu\", i ? \" \" : \"\", adler(s));\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "tri2": {
    "desc": "T bộ ba số nguyên dương, kiểm tra có tạo được tam giác.",
    "pseudo": "Đọc a,b,c; kiểm tra ba bất đẳng thức tam giác nghiêm ngặt.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int T;\n    long long a, b, c;\n    scanf(\"%d\", &T);\n    while (T--) {\n        scanf(\"%lld%lld%lld\", &a, &b, &c);\n        puts(a + b > c && a + c > b && b + c > a ? \"YES\" : \"NO\");\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "2\n1 2 3\n2 3 4",
        "NO\nYES"
      ]
    ],
    "note": "O(T). Dùng long long cho tổng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int T;\n    long long a, b, c;\n    cin >> T;\n    while (T--) {\n        cin >> a >> b >> c;\n        cout << (a + b > c && a + c > b && b + c > a ? \"YES\" : \"NO\") << '\\n';\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "sort": {
    "desc": "Sắp xếp n số trong miền 1..10^7, n≤10^7; không dùng thư viện sort.",
    "pseudo": "Đếm tần suất; duyệt giá trị từ nhỏ đến lớn và in theo số lần.",
    "code": "#include <stdio.h>\n\nstatic int c[10000001];\nint main(void) {\n    int n, x, m = 0;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        c[x]++;\n        if (x > m)\n            m = x;\n    }\n    int first = 1;\n    for (int i = 1; i <= m; i++)\n        while (c[i] > 0) {\n            printf(\"%s%d\", first ? \"\" : \" \", i);\n            first = 0;\n            c[i]--;\n        }\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "5\n5 3 6 7 2",
        "2 3 5 6 7"
      ]
    ],
    "note": "Counting Sort O(n+max), khoảng 40 MB. C++ tắt đồng bộ I/O để tăng tốc; giới hạn 1 giây cần benchmark thực tế trước khi khẳng định AC.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic int c[10000001];\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, m = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        c[x]++;\n        if (x > m)\n            m = x;\n    }\n    int first = 1;\n    for (int i = 1; i <= m; i++)\n        while (c[i] > 0) {\n            cout << (first ? \"\" : \" \") << i;\n            first = 0;\n            c[i]--;\n        }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "top3": {
    "desc": "In tối đa 3 số lớn nhất theo thứ tự giảm, giữ cả giá trị trùng.",
    "pseudo": "Giữ mảng 3 phần tử giảm dần; chèn x vào đúng chỗ, bỏ phần dư.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, x, a[3] = {- 1, -1, -1};\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        for (int j = 0; j < 3; j++)\n            if (x > a[j]) {\n                for (int k = 2; k > j; k--)\n                    a[k] = a[k - 1];\n                a[j] = x;\n                break;\n            }\n    }\n    for (int i = 0; i < n && i < 3; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "5\n5 3 6 7 2",
        "7 6 5"
      ],
      [
        "2\n6 6",
        "6 6"
      ]
    ],
    "note": "O(n), O(1). Sentinel -1 hợp lệ vì đề cho số không âm.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, a[3] = {- 1, -1, -1};\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        for (int j = 0; j < 3; j++)\n            if (x > a[j]) {\n                for (int k = 2; k > j; k--)\n                    a[k] = a[k - 1];\n                a[j] = x;\n                break;\n            }\n    }\n    for (int i = 0; i < n && i < 3; i++) {\n        if (i) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "shop": {
    "desc": "n giá 1..100, ngân sách m; mua nhiều món nhất.",
    "pseudo": "Đếm số món theo giá; mua từ giá nhỏ nhất; dừng khi không đủ tiền.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, m, x, c[101] = {0}, ans = 0;\n    scanf(\"%d%d\", &n, &m);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        c[x]++;\n    }\n    for (int p = 1; p <= 100; p++) {\n        int k = m / p;\n        if (k > c[p])\n            k = c[p];\n        ans += k;\n        m -= k * p;\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}\n",
    "tests": [
      [
        "5 9\n1 3 1 3 3",
        "4"
      ]
    ],
    "note": "O(n+100), tham lam mua rẻ trước.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m, x, c[101] = {0}, ans = 0;\n    cin >> n >> m;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        c[x]++;\n    }\n    for (int p = 1; p <= 100; p++) {\n        int k = m / p;\n        if (k > c[p])\n            k = c[p];\n        ans += k;\n        m -= k * p;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "dist": {
    "desc": "Đếm tần suất 0..99 và in đủ 100 số.",
    "pseudo": "Khởi tạo c[100]=0; đọc x, tăng c[x]; in toàn bộ c.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, x, c[100] = {0};\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        c[x]++;\n    }\n    for (int i = 0; i < 100; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", c[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "100\n0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
        "100 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0"
      ]
    ],
    "note": "O(n+100). In cả số 0.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, c[100] = {0};\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        c[x]++;\n    }\n    for (int i = 0; i < 100; i++) {\n        if (i) {\n            cout << ' ';\n        }\n        cout << c[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "merge": {
    "desc": "Ghép hai dãy chưa sắp xếp rồi in tăng dần.",
    "pseudo": "Đọc hai dãy vào cùng mảng; tự merge sort; in.",
    "code": "#include <stdio.h>\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main(void) {\n    int n, m;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%lld\", &a[i]);\n    scanf(\"%d\", &m);\n    for (int i = 0; i < m; i++)\n        scanf(\"%lld\", &a[n + i]);\n    mergeSort(0, n + m - 1);\n    for (int i = 0; i < n + m; i++)\n        printf(\"%s%lld\", i ? \" \" : \"\", a[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n6 8 1 3\n3\n7 6 2",
        "1 2 3 6 6 7 8"
      ]
    ],
    "note": "O((n+m)log(n+m)). Đề không nói hai dãy đã được sắp xếp; không merge trực tiếp.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, m;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    cin >> m;\n    for (int i = 0; i < m; i++)\n        cin >> a[n + i];\n    mergeSort(0, n + m - 1);\n    for (int i = 0; i < n + m; i++) {\n        if (i) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "qquery": {
    "desc": "Loại 1 x: enqueue, loại 2: bỏ đầu, loại 3: in đầu hoặc Empty!.",
    "pseudo": "Dùng mảng và hai chỉ số l,r; chỉ đọc đầu nếu l<r.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int T, t, x, l = 0, r = 0;\n    static int a[100005];\n    scanf(\"%d\", &T);\n    while (T--) {\n        scanf(\"%d\", &t);\n        if (t == 1) {\n            scanf(\"%d\", &x);\n            a[r++] = x;\n        }\n        else if (t == 2) {\n            if (l < r)\n                l++;\n        }\n        else if (t == 3) {\n            if (l < r)\n                printf(\"%d\\n\", a[l]);\n            else\n                puts(\"Empty!\");\n        }\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "8\n1 5\n1 7\n1 6\n2\n3\n2\n2\n3",
        "7\nEmpty!"
      ]
    ],
    "note": "T≤10^5 nên mảng tuyến tính đủ, mỗi thao tác O(1).",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int T, t, x, l = 0, r = 0;\n    static int a[100005];\n    cin >> T;\n    while (T--) {\n        cin >> t;\n        if (t == 1) {\n            cin >> x;\n            a[r++] = x;\n        }\n        else if (t == 2) {\n            if (l < r)\n                l++;\n        }\n        else if (t == 3) {\n            if (l < r)\n                cout << a[l] << \"\\n\";\n            else\n                cout << \"Empty!\" << '\\n';\n        }\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "squery": {
    "desc": "Loại 1 x: push, loại 2: pop, loại 3: in đỉnh hoặc Empty!.",
    "pseudo": "top biểu diễn số phần tử; push a[top++]; pop top--; peek a[top-1].",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int T, t, x, top = 0;\n    static int a[100005];\n    scanf(\"%d\", &T);\n    while (T--) {\n        scanf(\"%d\", &t);\n        if (t == 1) {\n            scanf(\"%d\", &x);\n            a[top++] = x;\n        }\n        else if (t == 2) {\n            if (top)\n                top--;\n        }\n        else if (t == 3) {\n            if (top)\n                printf(\"%d\\n\", a[top - 1]);\n            else\n                puts(\"Empty!\");\n        }\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "6\n1 15\n1 20\n2\n3\n2\n3",
        "15\nEmpty!"
      ]
    ],
    "note": "O(T), không dùng std::stack.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int T, t, x, top = 0;\n    static int a[100005];\n    cin >> T;\n    while (T--) {\n        cin >> t;\n        if (t == 1) {\n            cin >> x;\n            a[top++] = x;\n        }\n        else if (t == 2) {\n            if (top)\n                top--;\n        }\n        else if (t == 3) {\n            if (top)\n                cout << a[top - 1] << \"\\n\";\n            else\n                cout << \"Empty!\" << '\\n';\n        }\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "stack2": {
    "desc": "Loại 1: bỏ đỉnh; loại 2 u: thêm. Sau mọi hành động in từ đỉnh xuống đáy.",
    "pseudo": "Duy trì top, cuối cùng pop/in đến rỗng.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, t, x, top = 0;\n    static int a[100005];\n    scanf(\"%d\", &n);\n    while (n--) {\n        scanf(\"%d\", &t);\n        if (t == 1) {\n            if (top)\n                top--;\n        }\n        else if (t == 2) {\n            scanf(\"%d\", &x);\n            a[top++] = x;\n        }\n    }\n    for (int i = top - 1; i >= 0; i--)\n        printf(\"%s%d\", i == top - 1 ? \"\" : \" \", a[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "5\n1\n2 8\n2 9\n1\n2 10",
        "10 8"
      ]
    ],
    "note": "Tên Stack hai không có nghĩa là hai stack.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, t, x, top = 0;\n    static int a[100005];\n    cin >> n;\n    while (n--) {\n        cin >> t;\n        if (t == 1) {\n            if (top)\n                top--;\n        }\n        else if (t == 2) {\n            cin >> x;\n            a[top++] = x;\n        }\n    }\n    for (int i = top - 1; i >= 0; i--) {\n        if (i != top - 1) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "stackarr": {
    "desc": "Stack mảng tối đa 1000, thao tác 1 pop, 2 u push; in stack cuối.",
    "pseudo": "Dùng top và mảng 1000 ô; khi rỗng bỏ qua pop; in từ đỉnh đến đáy.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, t, x, top = 0;\n    static int a[1000];\n    scanf(\"%d\", &n);\n    while (n--) {\n        scanf(\"%d\", &t);\n        if (t == 1) {\n            if (top)\n                top--;\n        }\n        else if (t == 2) {\n            scanf(\"%d\", &x);\n            if (top < 1000)\n                a[top++] = x;\n        }\n    }\n    for (int i = top - 1; i >= 0; i--)\n        printf(\"%s%d\", i == top - 1 ? \"\" : \" \", a[i]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n1\n2 8\n2 9\n1",
        "8"
      ]
    ],
    "note": "Đề mẫu chỉ còn một phần tử, chưa phân biệt thứ tự in nhiều phần tử; chọn thứ tự LIFO như Stack hai.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, t, x, top = 0;\n    static int a[1000];\n    cin >> n;\n    while (n--) {\n        cin >> t;\n        if (t == 1) {\n            if (top)\n                top--;\n        }\n        else if (t == 2) {\n            cin >> x;\n            if (top < 1000)\n                a[top++] = x;\n        }\n    }\n    for (int i = top - 1; i >= 0; i--) {\n        if (i != top - 1) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Lời giải tham khảo – thứ tự nhiều phần tử chưa rõ trong mẫu"
  },
  "queue": {
    "desc": "Queue tối đa 500 phần tử, loại 1 dequeue, loại 2 u enqueue, in trạng thái cuối theo FIFO.",
    "pseudo": "Dùng mảng vòng; l và count; enqueue tại (l+count)%500.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, t, x, l = 0, c = 0, a[500];\n    scanf(\"%d\", &n);\n    while (n--) {\n        scanf(\"%d\", &t);\n        if (t == 1) {\n            if (c) {\n                l = (l + 1) % 500;\n                c--;\n            }\n        }\n        else if (t == 2) {\n            scanf(\"%d\", &x);\n            if (c < 500) {\n                a[(l + c) % 500] = x;\n                c++;\n            }\n        }\n    }\n    for (int i = 0; i < c; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", a[(l + i) % 500]);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "6\n1\n2 8\n2 9\n1\n2 4\n2 6",
        "9 4 6"
      ]
    ],
    "note": "O(n); bỏ qua khi đầy/rỗng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, t, x, l = 0, c = 0, a[500];\n    cin >> n;\n    while (n--) {\n        cin >> t;\n        if (t == 1) {\n            if (c) {\n                l = (l + 1) % 500;\n                c--;\n            }\n        }\n        else if (t == 2) {\n            cin >> x;\n            if (c < 500) {\n                a[(l + c) % 500] = x;\n                c++;\n            }\n        }\n    }\n    for (int i = 0; i < c; i++) {\n        if (i) {\n            cout << ' ';\n        }\n        cout << a[(l + i) % 500];\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "pre": {
    "desc": "Cây lưu mảng 0-based, -1 là rỗng. In tiền thứ tự.",
    "pseudo": "In gốc → Duyệt trái → Duyệt phải",
    "code": "#include <stdio.h>\n\nstatic int a[100005];\nvoid walk(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    printf(\"%d \", B[pos]);\n    walk(B, max_index, 2 * pos + 1);\n    walk(B, max_index, 2 * pos + 2);\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    walk(a, n, 0);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n1 4 -1 5",
        "1 4 5"
      ]
    ],
    "note": "O(n), điều kiện dừng trước khi đọc mảng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic int a[100005];\nvoid walk(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    cout << B[pos] << \" \";\n    walk(B, max_index, 2 * pos + 1);\n    walk(B, max_index, 2 * pos + 2);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    walk(a, n, 0);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "in": {
    "desc": "Cây lưu mảng 0-based, -1 là rỗng. In trung thứ tự.",
    "pseudo": "Duyệt trái → In gốc → Duyệt phải",
    "code": "#include <stdio.h>\n\nstatic int a[100005];\nvoid walk(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    walk(B, max_index, 2 * pos + 1);\n    printf(\"%d \", B[pos]);\n    walk(B, max_index, 2 * pos + 2);\n}\n\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    walk(a, n, 0);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n1 4 -1 5",
        "5 4 1"
      ]
    ],
    "note": "O(n), điều kiện dừng trước khi đọc mảng.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic int a[100005];\nvoid walk(int B[], int max_index, int pos) {\n    if (pos >= max_index || B[pos] == -1)\n        return;\n    walk(B, max_index, 2 * pos + 1);\n    cout << B[pos] << \" \";\n    walk(B, max_index, 2 * pos + 2);\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    walk(a, n, 0);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "bs": {
    "desc": "BST đã lưu bằng mảng, tìm k, in 1 nếu có, 0 nếu không.",
    "pseudo": "i=0; so sánh; nhỏ đi 2i+1, lớn đi 2i+2; dừng khi -1 hoặc ngoài mảng.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, k, i = 0;\n    static int a[700005];\n    scanf(\"%d%d\", &n, &k);\n    for (int j = 0; j < n; j++)\n        scanf(\"%d\", &a[j]);\n    while (i < n && a[i] != -1 && a[i] != k)\n        i = k < a[i] ? 2 * i + 1 : 2 * i + 2;\n    printf(\"%d\\n\", i < n && a[i] == k);\n    return 0;\n}\n",
    "tests": [
      [
        "19 19\n37 25 38 11 -1 -1 -1 -1 16 -1 -1 -1 -1 -1 -1 -1 -1 -1 19",
        "1"
      ]
    ],
    "note": "Tìm O(h), đọc input O(n). Không xây lại BST.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k, i = 0;\n    static int a[700005];\n    cin >> n >> k;\n    for (int j = 0; j < n; j++)\n        cin >> a[j];\n    while (i < n && a[i] != -1 && a[i] != k)\n        i = k < a[i] ? 2 * i + 1 : 2 * i + 2;\n    cout << (i < n && a[i] == k) << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "bd": {
    "desc": "Chèn khóa không trùng, xóa k, nếu hai con dùng node nhỏ nhất nhánh phải, in preorder.",
    "pseudo": "Tìm node; 0/1 con nối con còn lại; 2 con sao chép successor rồi xóa successor.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = (Node*) malloc(sizeof(Node));\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = NULL;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        printf(\"%d \", p->data);\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nNode* erase(Node* root, int k) {\n    Node** p = &root;\n    while (*p && (*p)->data != k)\n        p = k < (*p)->data ? &(*p)->left : &(*p)->right;\n    if (!*p)\n        return root;\n    Node* q = *p;\n    if (q->left && q->right) {\n        Node** s = &q->right;\n        while ((*s)->left)\n            s = &(*s)->left;\n        Node* r = *s;\n        q->data = r->data;\n        *s = r->right;\n        free(r);\n    }\n    else {\n        *p = q->left ? q->left : q->right;\n        free(q);\n    }\n    return root;\n}\n\nint main(void) {\n    int n, x, k;\n    Node* root = NULL;\n    scanf(\"%d%d\", &n, &k);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        root = insert(root, x);\n    }\n    root = erase(root, k);\n    preorder(root);\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "6 19\n37 25 38 11 16 19",
        "37 25 11 16 38"
      ],
      [
        "3 3\n3 3 4",
        "4"
      ]
    ],
    "note": "BST lệch có thể O(n²) khi xây cây; chưa xác nhận AC giới hạn lớn.",
    "cpp": "#include <iostream>\n#include <cstdlib>\n\nusing namespace std;\n\ntypedef struct Node {\n    int data;\n    struct Node* left, *right;\n} Node;\n\nNode* createNode(int data) {\n    Node* p = new Node;\n    if (!p)\n        exit(1);\n    p->data = data;\n    p->left = p->right = nullptr;\n    return p;\n}\n\nNode* insert(Node* root, int x) {\n    Node** p = &root;\n    while (*p) {\n        if (x == (*p)->data)\n            return root;\n        if (x < (*p)->data)\n            p = &(*p)->left;\n        else\n            p = &(*p)->right;\n    }\n    *p = createNode(x);\n    return root;\n}\n\nstatic Node* stack[100005];\nvoid preorder(Node* root) {\n    int top = 0;\n    if (root)\n        stack[top++] = root;\n    while (top) {\n        Node* p = stack[--top];\n        cout << p->data << \" \";\n        if (p->right)\n            stack[top++] = p->right;\n        if (p->left)\n            stack[top++] = p->left;\n    }\n}\n\nNode* erase(Node* root, int k) {\n    Node** p = &root;\n    while (*p && (*p)->data != k)\n        p = k < (*p)->data ? &(*p)->left : &(*p)->right;\n    if (!*p)\n        return root;\n    Node* q = *p;\n    if (q->left && q->right) {\n        Node** s = &q->right;\n        while ((*s)->left)\n            s = &(*s)->left;\n        Node* r = *s;\n        q->data = r->data;\n        *s = r->right;\n        delete r;\n    }\n    else {\n        *p = q->left ? q->left : q->right;\n        delete q;\n    }\n    return root;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, k;\n    Node* root = nullptr;\n    cin >> n >> k;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        root = insert(root, x);\n    }\n    root = erase(root, k);\n    preorder(root);\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "search": {
    "desc": "Tìm vị trí cuối cùng của k, 1-based; không có trả -1.",
    "pseudo": "Duyệt từ 1..n, gặp k cập nhật ans=i.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, k, x, ans = -1;\n    scanf(\"%d%d\", &n, &k);\n    for (int i = 1; i <= n; i++) {\n        scanf(\"%d\", &x);\n        if (x == k)\n            ans = i;\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}\n",
    "tests": [
      [
        "4 4\n3 1 4 6",
        "3"
      ],
      [
        "5 2\n2 1 2 3 2",
        "5"
      ]
    ],
    "note": "O(n) thời gian, O(1) bộ nhớ. Không cần lưu cả mảng; n lớn nên cần nhập xuất nhanh. Chưa benchmark PUOJ.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k, x, ans = -1;\n    cin >> n >> k;\n    for (int i = 1; i <= n; i++) {\n        cin >> x;\n        if (x == k)\n            ans = i;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "binary": {
    "desc": "Tìm k trong dãy tăng phân biệt, trả vị trí 1-based hoặc -1.",
    "pseudo": "Tìm nhị phân [l,r], so sánh mid với k; trả mid+1.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, k, ans = -1;\n    static int a[1000005];\n    scanf(\"%d%d\", &n, &k);\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == k) {\n            ans = m + 1;\n            break;\n        }\n        if (a[m] < k)\n            l = m + 1;\n        else\n            r = m - 1;\n    }\n    printf(\"%d\\n\", ans);\n    return 0;\n}\n",
    "tests": [
      [
        "5 3\n1 3 6 7 8",
        "2"
      ]
    ],
    "note": "O(log n) tìm, O(n) đọc. Không dùng binary_search.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, k, ans = -1;\n    static int a[1000005];\n    cin >> n >> k;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    int l = 0, r = n - 1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == k) {\n            ans = m + 1;\n            break;\n        }\n        if (a[m] < k)\n            l = m + 1;\n        else\n            r = m - 1;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "find1": {
    "desc": "Dãy u_i=i²+1, tìm giá trị nhỏ nhất ≥x. Mẫu xác nhận i bắt đầu 1.",
    "pseudo": "Lower bound trên chỉ số i trong [1,n].",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long n, x;\n    int T;\n    scanf(\"%lld%d\", &n, &T);\n    while (T--) {\n        scanf(\"%lld\", &x);\n        long long l = 1, r = n;\n        while (l < r) {\n            long long m = l + (r - l) / 2;\n            if (m * m + 1 >= x)\n                r = m;\n            else\n                l = m + 1;\n        }\n        printf(\"%lld\\n\", l * l + 1);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "10\n5\n1\n5\n10\n20\n50",
        "2\n5\n10\n26\n50"
      ]
    ],
    "note": "O(T log n). Đề không quy định trường hợp x>u_n; code giả định có kết quả trong n phần tử.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    long long n, x;\n    int T;\n    cin >> n >> T;\n    while (T--) {\n        cin >> x;\n        long long l = 1, r = n;\n        while (l < r) {\n            long long m = l + (r - l) / 2;\n            if (m * m + 1 >= x)\n                r = m;\n            else\n                l = m + 1;\n        }\n        cout << (l * l + 1) << \"\\n\";\n    }\n    return 0;\n}\n",
    "status": "Lời giải tham khảo – đề không nêu trường hợp x vượt u_n"
  },
  "find2": {
    "desc": "Mỗi x, in Y nếu tồn tại, N nếu không.",
    "pseudo": "Tự merge sort; tìm cận bằng nhị phân mỗi truy vấn.",
    "code": "#include <stdio.h>\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main(void) {\n    int n, T;\n    long long x;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%lld\", &a[i]);\n    mergeSort(0, n - 1);\n    scanf(\"%d\", &T);\n    while (T--) {\n        scanf(\"%lld\", &x);\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] < x)\n                l = m + 1;\n            else\n                r = m;\n        }\n        puts(l < n && a[l] == x ? \"Y\" : \"N\");\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "3\n9 1 5\n3\n1\n7\n9",
        "Y\nN\nY"
      ]
    ],
    "note": "O(n log n+T log n); dùng long long vì a_i tới 10^18.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, T;\n    long long x;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    mergeSort(0, n - 1);\n    cin >> T;\n    while (T--) {\n        cin >> x;\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] < x)\n                l = m + 1;\n            else\n                r = m;\n        }\n        cout << (l < n && a[l] == x ? \"Y\" : \"N\") << '\\n';\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "find3": {
    "desc": "Mỗi x, in phần tử lớn nhất ≤x, không có in -1.",
    "pseudo": "Tự merge sort; tìm cận bằng nhị phân mỗi truy vấn.",
    "code": "#include <stdio.h>\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main(void) {\n    int n, T;\n    long long x;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++)\n        scanf(\"%lld\", &a[i]);\n    mergeSort(0, n - 1);\n    scanf(\"%d\", &T);\n    while (T--) {\n        scanf(\"%lld\", &x);\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] <= x)\n                l = m + 1;\n            else\n                r = m;\n        }\n        printf(\"%lld\\n\", l ? a[l - 1] : -1LL);\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "10\n1 11 3 4 7 6 5 8 9 10\n2\n2\n12",
        "1\n11"
      ]
    ],
    "note": "O(n log n+T log n); dùng long long vì a_i tới 10^18.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, T;\n    long long x;\n    cin >> n;\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    mergeSort(0, n - 1);\n    cin >> T;\n    while (T--) {\n        cin >> x;\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] <= x)\n                l = m + 1;\n            else\n                r = m;\n        }\n        cout << (l ? a[l - 1] : -1LL) << \"\\n\";\n    }\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "height": {
    "desc": "Với mỗi học sinh, đếm số học sinh thấp hơn nghiêm ngặt.",
    "pseudo": "Sao chép chiều cao, merge sort; lower bound cho mỗi giá trị gốc.",
    "code": "#include <stdio.h>\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nstatic long long orig[100005];\nint main(void) {\n    int n;\n    scanf(\"%d\", &n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lld\", &orig[i]);\n        a[i] = orig[i];\n    }\n    mergeSort(0, n - 1);\n    for (int i = 0; i < n; i++) {\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] < orig[i])\n                l = m + 1;\n            else\n                r = m;\n        }\n        printf(\"%s%d\", i ? \" \" : \"\", l);\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "tests": [
      [
        "4\n110 120 130 140",
        "0 1 2 3"
      ],
      [
        "4\n3 1 3 2",
        "2 0 2 1"
      ]
    ],
    "note": "O(n log n), chiều cao bằng nhau không được tính.",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nstatic long long a[200005], tmp[200005];\nvoid mergeSort(int l, int r) {\n    if (l >= r)\n        return;\n    int m = l + (r - l) / 2;\n    mergeSort(l, m);\n    mergeSort(m + 1, r);\n    int i = l, j = m + 1, k = l;\n    while (i <= m && j <= r)\n        tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n    while (i <= m)\n        tmp[k++] = a[i++];\n    while (j <= r)\n        tmp[k++] = a[j++];\n    for (k = l; k <= r; k++)\n        a[k] = tmp[k];\n}\n\nstatic long long orig[100005];\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    for (int i = 0; i < n; i++) {\n        cin >> orig[i];\n        a[i] = orig[i];\n    }\n    mergeSort(0, n - 1);\n    for (int i = 0; i < n; i++) {\n        int l = 0, r = n;\n        while (l < r) {\n            int m = l + (r - l) / 2;\n            if (a[m] < orig[i])\n                l = m + 1;\n            else\n                r = m;\n        }\n        cout << (i ? \" \" : \"\") << l;\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "status": "Tham khảo, chưa nộp PUOJ"
  },
  "div": {
    "desc": "Giả định: nhập hai số nguyên a,b, b khác 0; in thương nguyên.",
    "pseudo": "Kiểm tra mẫu và giới hạn trước; nếu yêu cầu thương nguyên thì a/b, nếu thương thực thì ép kiểu.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld%lld\", &a, &b) == 2 && b != 0)\n        printf(\"%lld\\n\", a / b);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    long long a, b;\n    if ((cin >> a >> b) && b != 0)\n        cout << (a / b) << \"\\n\";\n    return 0;\n}\n",
    "tests": [
      [
        "7 2",
        "3"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "iou": {
    "desc": "Giả định: nhập 8 tọa độ hai hình chữ nhật chuẩn hóa; in IoU với 6 chữ số thập phân.",
    "pseudo": "Tính giao bằng min cạnh phải - max cạnh trái; diện tích hợp = tổng diện tích - giao.",
    "code": "#include <stdio.h>\n\ndouble min2(double a, double b) {\n    return a < b ? a : b;\n}\n\ndouble max2(double a, double b) {\n    return a > b ? a : b;\n}\n\nint main(void) {\n    double x1, y1, x2, y2, X1, Y1, X2, Y2;\n    if (scanf(\"%lf%lf%lf%lf%lf%lf%lf%lf\", &x1, &y1, &x2, &y2, &X1, &Y1, &X2, &Y2) != 8)\n        return 0;\n    double w = max2(0, min2(x2, X2) - max2(x1, X1));\n    double h = max2(0, min2(y2, Y2) - max2(y1, Y1));\n    double inter = w * h, uni = (x2 - x1) * (y2 - y1) + (X2 - X1) * (Y2 - Y1) - inter;\n    printf(\"%.6f\\n\", uni > 0 ? inter / uni : 0);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n#include <iomanip>\n\nusing namespace std;\n\ndouble min2(double a, double b) {\n    return a < b ? a : b;\n}\n\ndouble max2(double a, double b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    double x1, y1, x2, y2, X1, Y1, X2, Y2;\n    if (!(cin >> x1 >> y1 >> x2 >> y2 >> X1 >> Y1 >> X2 >> Y2))\n        return 0;\n    double w = max2(0, min2(x2, X2) - max2(x1, X1));\n    double h = max2(0, min2(y2, Y2) - max2(y1, Y1));\n    double inter = w * h, uni = (x2 - x1) * (y2 - y1) + (X2 - X1) * (Y2 - Y1) - inter;\n    cout << fixed << setprecision(6) << (uni > 0 ? inter / uni : 0) << \"\\n\";\n    return 0;\n}\n",
    "tests": [
      [
        "0 0 2 2 0 0 2 2",
        "1.000000"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "tri": {
    "desc": "Giả định: nhập ba cạnh nguyên dương; in YES nếu là tam giác, NO nếu không.",
    "pseudo": "Kiểm tra cạnh dương, tổng hai cạnh lớn hơn cạnh còn lại.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long a, b, c, t;\n    if (scanf(\"%lld%lld%lld\", &a, &b, &c) != 3)\n        return 0;\n    if (a > b) {\n        t = a;\n        a = b;\n        b = t;\n    }\n    if (b > c) {\n        t = b;\n        b = c;\n        c = t;\n    }\n    if (a > b) {\n        t = a;\n        a = b;\n        b = t;\n    }\n    puts(a > 0 && a > c - b ? \"YES\" : \"NO\");\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    long long a, b, c, t;\n    if (!(cin >> a >> b >> c))\n        return 0;\n    if (a > b) {\n        t = a;\n        a = b;\n        b = t;\n    }\n    if (b > c) {\n        t = b;\n        b = c;\n        c = t;\n    }\n    if (a > b) {\n        t = a;\n        a = b;\n        b = t;\n    }\n    cout << (a > 0 && a > c - b ? \"YES\" : \"NO\") << '\\n';\n    return 0;\n}\n",
    "tests": [
      [
        "3 4 5",
        "YES"
      ],
      [
        "1 2 3",
        "NO"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "djb": {
    "desc": "Giả định: nhập một dòng, in hash DJB2 32-bit; chưa xác minh yêu cầu bảng băm của đề.",
    "pseudo": "Bắt đầu h=5381; mỗi byte cập nhật h=h*33+c; ánh xạ h%m; nếu bận thì dò theo quy tắc đề.",
    "code": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main(void) {\n    uint32_t h = 5381;\n    int c;\n    while ((c = getchar()) != EOF && c != '\\n' && c != '\\r')\n        h = h * 33u + (unsigned char) c;\n    printf(\"%\" PRIu32 \"\\n\", h);\n    return 0;\n}\n",
    "cpp": "#include <cstdio>\n#include <stdint.h>\n#include <inttypes.h>\n\nint main() {\n    uint32_t h = 5381;\n    int c;\n    while ((c = getchar()) != EOF && c != '\\n' && c != '\\r')\n        h = h * 33u + (unsigned char) c;\n    printf(\"%\" PRIu32 \"\\n\", h);\n    return 0;\n}\n",
    "tests": [
      [
        "a",
        "177670"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "rev": {
    "desc": "Giả định: nhập n rồi n số nguyên; in dãy đảo ngược.",
    "pseudo": "Hai chỉ số l=0,r=n-1; đổi chỗ, tiến l và lùi r.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n;\n    if (scanf(\"%d\", &n) != 1 || n < 0)\n        return 0;\n    int* a = (int*) malloc((size_t) n * sizeof * a);\n    if (n && !a)\n        return 1;\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    for (int i = 0; i < n / 2; i++) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n    for (int i = 0; i < n; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    puts(\"\");\n    free(a);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    if (!(cin >> n) || n < 0)\n        return 0;\n    int* a = new int[n];\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    for (int i = 0; i < n / 2; i++) {\n        int t = a[i];\n        a[i] = a[n - 1 - i];\n        a[n - 1 - i] = t;\n    }\n    for (int i = 0; i < n; i++) {\n        if (i > 0) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    delete[] a;\n    return 0;\n}\n",
    "tests": [
      [
        "5\n1 2 3 4 5",
        "5 4 3 2 1"
      ],
      [
        "1\n9",
        "9"
      ]
    ],
    "note": "O(n) thời gian, O(n) bộ nhớ lưu mảng, O(1) bộ nhớ phụ để đảo tại chỗ. Chưa xác minh định dạng đề gốc.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "ins": {
    "desc": "Giả định: nhập n, vị trí v (từ 1), giá trị x, rồi n phần tử; in mảng sau chèn.",
    "pseudo": "Dịch phải từ n-1 về pos, gán x, tăng n.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n, v, x;\n    if (scanf(\"%d%d%d\", &n, &v, &x) != 3 || n < 0 || v < 1 || v > n + 1)\n        return 0;\n    int* a = (int*) malloc(((size_t) n + 1) * sizeof * a);\n    if (!a)\n        return 1;\n    for (int i = 0; i < n; i++)\n        scanf(\"%d\", &a[i]);\n    int pos = v - 1;\n    for (int i = n; i > pos; i--)\n        a[i] = a[i - 1];\n    a[pos] = x;\n    n++;\n    for (int i = 0; i < n; i++)\n        printf(\"%s%d\", i ? \" \" : \"\", a[i]);\n    puts(\"\");\n    free(a);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, v, x;\n    if (!(cin >> n >> v >> x) || n < 0 || v < 1 || v > n + 1)\n        return 0;\n    int* a = new int[n + 1];\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    int pos = v - 1;\n    for (int i = n; i > pos; i--)\n        a[i] = a[i - 1];\n    a[pos] = x;\n    n++;\n    for (int i = 0; i < n; i++) {\n        if (i > 0) {\n            cout << ' ';\n        }\n        cout << a[i];\n    }\n    cout << '\\n';\n    delete[] a;\n    return 0;\n}\n",
    "tests": [
      [
        "4 2 7\n1 2 3 4",
        "1 7 2 3 4"
      ],
      [
        "0 1 8",
        "8"
      ]
    ],
    "note": "O(n) thời gian, O(n) bộ nhớ lưu mảng, O(1) bộ nhớ phụ cho dịch phải. Chưa xác minh thứ tự nhập và chỉ số đề gốc.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "minmax": {
    "desc": "Giả định: nhập n rồi n số; tạo DSLK đơn, in min và max nếu không rỗng.",
    "pseudo": "Lấy data đầu làm min/max; duyệt next, cập nhật cả hai.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof * p);\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    if (scanf(\"%d\", &n) != 1 || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        if (head == NULL)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n    }\n    if (head != NULL) {\n        int mn = head->data, mx = mn;\n        for (Node* p = head; p != NULL; p = p->next) {\n            if (p->data < mn)\n                mn = p->data;\n            if (p->data > mx)\n                mx = p->data;\n        }\n        printf(\"%d %d\\n\", mn, mx);\n    }\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n#include <stdlib.h>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    if (!(cin >> n) || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        if (head == nullptr)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n    }\n    if (head != nullptr) {\n        int mn = head->data, mx = mn;\n        for (Node* p = head; p != nullptr; p = p->next) {\n            if (p->data < mn)\n                mn = p->data;\n            if (p->data > mx)\n                mx = p->data;\n        }\n        cout << mn << \" \" << mx << \"\\n\";\n    }\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "4\n3 -1 7 2",
        "-1 7"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "max": {
    "desc": "Giả định: nhập n>0 rồi n số nguyên, in giá trị lớn nhất.",
    "pseudo": "Khởi tạo max bằng a[0]; duyệt phần còn lại.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, x, m;\n    if (scanf(\"%d%d\", &n, &m) != 2 || n <= 0)\n        return 0;\n    for (int i = 1; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (x > m)\n            m = x;\n    }\n    printf(\"%d\\n\", m);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, m;\n    if (!(cin >> n >> m) || n <= 0)\n        return 0;\n    for (int i = 1; i < n; i++) {\n        cin >> x;\n        if (x > m)\n            m = x;\n    }\n    cout << m << \"\\n\";\n    return 0;\n}\n",
    "tests": [
      [
        "4\n-7 -2 -8 -4",
        "-2"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "even": {
    "desc": "Giả định: nhập n rồi n số nguyên; in các số chẵn theo thứ tự ban đầu.",
    "pseudo": "Duyệt; nếu a[i]%2==0 thì in.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n, x, first = 1;\n    if (scanf(\"%d\", &n) != 1)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        if (x % 2 == 0) {\n            printf(\"%s%d\", first ? \"\" : \" \", x);\n            first = 0;\n        }\n    }\n    puts(\"\");\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x, first = 1;\n    if (!(cin >> n))\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        if (x % 2 == 0) {\n            cout << (first ? \"\" : \" \") << x;\n            first = 0;\n        }\n    }\n    cout << '\\n';\n    return 0;\n}\n",
    "tests": [
      [
        "5\n1 2 3 4 0",
        "2 4 0"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "rh": {
    "desc": "Giả định: nhập n rồi n số; lần lượt thêm đầu danh sách vòng, in một vòng.",
    "pseudo": "Nếu rỗng node tự trỏ; nếu không p.next=head; head=p; tail.next=head.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof * p);\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    if (scanf(\"%d\", &n) != 1 || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        if (!tail)\n            tail = p;\n        tail->next = head;\n    }\n    if (tail)\n        tail->next = NULL;\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n#include <stdlib.h>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    if (!(cin >> n) || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        if (!tail)\n            tail = p;\n        tail->next = head;\n    }\n    if (tail)\n        tail->next = nullptr;\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "3\n1 2 3",
        "3 2 1"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "kidhead": {
    "desc": "Giả định: nhập n rồi n số; thêm đầu DSLK đơn, in danh sách.",
    "pseudo": "Tạo node; nối với head cũ; cập nhật head.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof * p);\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    if (scanf(\"%d\", &n) != 1 || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        if (!tail)\n            tail = p;\n    }\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n#include <stdlib.h>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    if (!(cin >> n) || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        p->next = head;\n        head = p;\n        if (!tail)\n            tail = p;\n    }\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "3\n1 2 3",
        "3 2 1"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "kidring": {
    "desc": "Giả định: nhập n rồi n số theo thứ tự; xóa đầu danh sách vòng một lần rồi in.",
    "pseudo": "Rỗng: dừng; một node: đặt cả head,tail rỗng; còn nhiều: đổi head và nối tail; giải phóng.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int x) {\n    Node* p = (Node*) malloc(sizeof * p);\n    if (!p)\n        exit(1);\n    p->data = x;\n    p->next = NULL;\n    return p;\n}\n\nint main(void) {\n    int n, x;\n    Node* head = NULL, *tail = NULL;\n    if (scanf(\"%d\", &n) != 1 || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &x);\n        Node* p = createNode(x);\n        if (head == NULL)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n        tail->next = head;\n    }\n    if (head != NULL) {\n        Node* p = head;\n        if (head == tail)\n            head = tail = NULL;\n        else {\n            head = head->next;\n            tail->next = head;\n        }\n        free(p);\n    }\n    if (tail)\n        tail->next = NULL;\n    for (Node* p = head; p != NULL; p = p->next)\n        printf(\"%s%d\", p == head ? \"\" : \" \", p->data);\n    puts(\"\");\n    while (head != NULL) {\n        Node* p = head;\n        head = head->next;\n        free(p);\n    }\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n#include <stdlib.h>\n\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node* next;\n};\n\nNode* createNode(int x) {\n    Node* p = new Node;\n    p->data = x;\n    p->next = nullptr;\n    return p;\n}\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, x;\n    Node* head = nullptr, *tail = nullptr;\n    if (!(cin >> n) || n < 0)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        Node* p = createNode(x);\n        if (head == nullptr)\n            head = p;\n        else\n            tail->next = p;\n        tail = p;\n        tail->next = head;\n    }\n    if (head != nullptr) {\n        Node* p = head;\n        if (head == tail)\n            head = tail = nullptr;\n        else {\n            head = head->next;\n            tail->next = head;\n        }\n        delete p;\n    }\n    if (tail)\n        tail->next = nullptr;\n    for (Node* p = head; p != nullptr; p = p->next) {\n        if (p != head) {\n            cout << ' ';\n        }\n        cout << p->data;\n    }\n    cout << '\\n';\n    while (head != nullptr) {\n        Node* p = head;\n        head = head->next;\n        delete p;\n    }\n    return 0;\n}\n",
    "tests": [
      [
        "3\n1 2 3",
        "2 3"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "sumarr": {
    "desc": "Giả định: nhập n rồi n số nguyên; in tổng. Nếu đề có khung hàm, chỉ dùng phần hàm phù hợp.",
    "pseudo": "Duyệt cộng từng phần tử vào biến long long.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int n;\n    long long x, sum = 0;\n    if (scanf(\"%d\", &n) != 1)\n        return 0;\n    for (int i = 0; i < n; i++) {\n        scanf(\"%lld\", &x);\n        sum += x;\n    }\n    printf(\"%lld\\n\", sum);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    long long x, sum = 0;\n    if (!(cin >> n))\n        return 0;\n    for (int i = 0; i < n; i++) {\n        cin >> x;\n        sum += x;\n    }\n    cout << sum << \"\\n\";\n    return 0;\n}\n",
    "tests": [
      [
        "3\n1 2 3",
        "6"
      ]
    ],
    "note": "Kiểm tra định dạng nhập/xuất và khung hàm đề PUOJ trước khi nộp.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  },
  "aplus": {
    "desc": "Bài luyện cộng hai số nguyên. A Plus B là mã riêng, không chắc cùng giới hạn với A cộng B 328.",
    "pseudo": "Đọc hai số, cộng và in; nếu giới hạn lớn hơn long long thì phải dùng thuật toán cộng chuỗi.",
    "code": "#include <stdio.h>\n\nint main(void) {\n    long long a, b;\n    if (scanf(\"%lld%lld\", &a, &b) == 2)\n        printf(\"%lld\\n\", a + b);\n    return 0;\n}\n",
    "cpp": "#include <iostream>\n\nusing namespace std;\n\nint main() {\n    long long a, b;\n    if (cin >> a >> b)\n        cout << a + b << '\\n';\n    return 0;\n}\n",
    "tests": [
      [
        "3 4",
        "7"
      ]
    ],
    "note": "Chỉ đúng nếu input là hai số nguyên và tổng biểu diễn được bằng long long.",
    "status": "Chương trình hoàn chỉnh theo giả định – chưa xác minh đề gốc",
    "practice": true
  }
};
