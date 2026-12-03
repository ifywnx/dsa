window.PUOJ_SOLUTIONS={
  "sum": {
    "desc": "Đọc A, B, in tổng. Mỗi số thuộc miền int 32-bit.",
    "pseudo": "Đọc A,B → in A+B",
    "code": "#include <stdio.h>\nint main(void) {\n    long long a,b;\n    scanf(\"%lld%lld\",&a,&b);\n    printf(\"%lld\\n\",a+b);\n    return 0;\n}",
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
    "note": "long long tránh tràn số khi cộng."
  },
  "del": {
    "desc": "Đọc n, v và n phần tử; xóa phần tử thứ v (1-based).",
    "pseudo": "pos=v−1; dịch A[i+1] sang A[i] từ pos; giảm n; in.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,v; static int a[100005];\n    scanf(\"%d%d\",&n,&v);\n    for(int i=0;i<n;i++) scanf(\"%d\",&a[i]);\n    for(int i=v-1;i<n-1;i++) a[i]=a[i+1];\n    n--;\n    for(int i=0;i<n;i++) printf(\"%s%d\",i?\" \":\"\",a[i]);\n    puts(\"\");\n    return 0;\n}",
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
    "note": "Không truy cập a[n]. Đề cuối kỳ câu 1 cùng dạng."
  },
  "cnt": {
    "desc": "Đọc n,u; đếm số lần u xuất hiện trong n số.",
    "pseudo": "count=0; đọc từng x; nếu x=u thì tăng count; in.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,u,x,count=0;\n    scanf(\"%d%d\",&n,&u);\n    for(int i=0;i<n;i++) {\n        scanf(\"%d\",&x);\n        if(x==u) count++;\n    }\n    printf(\"%d\\n\",count);\n    return 0;\n}",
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
    "note": "Không cần lưu mảng; O(n) thời gian, O(1) bộ nhớ."
  },
  "word": {
    "desc": "Đọc dòng S và từ X; đếm từ bằng X, phân biệt hoa thường. Không dùng hàm tách từ.",
    "pseudo": "Duyệt từng ký tự; tại dấu cách hoặc cuối dòng, so sánh độ dài và ký tự của từ với X.",
    "code": "#include <stdio.h>\nint main(void) {\n    static char s[100005], x[100005];\n    if(!fgets(s,sizeof(s),stdin)) return 0;\n    if(scanf(\"%100000s\",x)!=1) return 0;\n    int len=0; while(x[len]) len++;\n    int start=0,count=0;\n    for(int i=0;;i++) {\n        char ch=s[i];\n        if(ch==' '||ch=='\\n'||ch=='\\r'||ch==0) {\n            if(i-start==len) {\n                int k=0;\n                while(k<len && s[start+k]==x[k]) k++;\n                if(k==len) count++;\n            }\n            start=i+1;\n            if(ch!=' ') break;\n        }\n    }\n    printf(\"%d\\n\",count);\n    return 0;\n}",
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
    "note": "Test thứ hai có khoảng trắng trước từ X, scanf bỏ qua; đề gốc không có dấu cách trong X."
  },
  "prime": {
    "desc": "Đọc n (1..10^6), in YES nếu nguyên tố, NO nếu không.",
    "pseudo": "Nếu n<2: NO; thử ước i từ 2 đến căn n; có ước: NO; hết: YES.",
    "code": "#include <stdio.h>\nint main(void) {\n    int n,ok=1;\n    scanf(\"%d\",&n);\n    if(n<2) ok=0;\n    for(int i=2;ok && i<=n/i;i++)\n        if(n%i==0) ok=0;\n    puts(ok?\"YES\":\"NO\");\n    return 0;\n}",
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
    "note": "i<=n/i tránh tràn i*i."
  },
  "square": {
    "desc": "Đếm các bộ 4 điểm phân biệt tạo hình vuông, N≤50.",
    "pseudo": "Duyệt bộ 4 điểm; tính 6 khoảng cách bình phương; sắp xếp 6 số bằng vòng lặp; kiểm tra bốn cạnh bằng nhau và hai đường chéo bằng 2 lần cạnh.",
    "code": "#include <stdio.h>\nint x[50],y[50];\nint dist(int a,int b){int dx=x[a]-x[b],dy=y[a]-y[b];return dx*dx+dy*dy;}\nint main(void){\n int n; long long count=0; scanf(\"%d\",&n);\n for(int i=0;i<n;i++) scanf(\"%d%d\",&x[i],&y[i]);\n for(int i=0;i<n;i++) for(int j=i+1;j<n;j++)\n for(int k=j+1;k<n;k++) for(int l=k+1;l<n;l++){\n  int d[6]={dist(i,j),dist(i,k),dist(i,l),dist(j,k),dist(j,l),dist(k,l)};\n  for(int a=0;a<5;a++) for(int b=a+1;b<6;b++) if(d[a]>d[b]){int t=d[a];d[a]=d[b];d[b]=t;}\n  if(d[0]>0&&d[0]==d[3]&&d[4]==d[5]&&d[4]==2*d[0]) count++;\n }\n printf(\"%lld\\n\",count); return 0;\n}",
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
    "note": "Tính bình phương, không dùng số thực. O(n^4), N≤50."
  },
  "head": {
    "desc": "Từ danh sách rỗng, thêm n số vào đầu và in từ đầu đến cuối.",
    "pseudo": "Tạo node → p.next=head → head=p.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,x; Node*h=NULL; scanf(\"%d\",&n);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);p->next=h;h=p;}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
    "tests": [
      [
        "4\n2 6 7 9",
        "9 7 6 2"
      ]
    ],
    "note": "O(n). Giữ nguyên danh sách bằng cách nối trước đổi head."
  },
  "tail": {
    "desc": "Thêm lần lượt n số vào cuối DSLK đơn.",
    "pseudo": "Tạo node; nếu rỗng head=tail=p; nếu không tail.next=p và tail=p.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,x; Node*h=NULL,*tail=NULL; scanf(\"%d\",&n);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);if(!h)h=p;else tail->next=p;tail=p;}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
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
    "note": "Giữ tail giúp O(n) tổng."
  },
  "mid": {
    "desc": "Mỗi truy vấn a,b: thêm a sau node đầu tiên có data=b, nếu không thấy b thì thêm đầu.",
    "pseudo": "Tìm b từ head; nếu thấy nối p sau node đó; nếu không nối p vào đầu.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,a,b;Node*h=NULL;scanf(\"%d\",&n);\n for(int i=0;i<n;i++){scanf(\"%d%d\",&a,&b);Node*q=h;while(q&&q->data!=b)q=q->next;Node*p=make(a);\n if(q){p->next=q->next;q->next=p;}else{p->next=h;h=p;}}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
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
    "note": "Khác slide: không tìm thấy b vẫn thêm đầu. O(n²) xấu nhất."
  },
  "dh": {
    "desc": "Thêm đầu n số rồi xóa đầu m lần.",
    "pseudo": "Lặp m lần: lưu head cũ, đổi head, free node cũ.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,m,x;Node*h=NULL;scanf(\"%d%d\",&n,&m);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);p->next=h;h=p;}\n while(m--&&h){Node*p=h;h=h->next;free(p);}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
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
    "note": "O(n+m)."
  },
  "dt": {
    "desc": "Thêm đầu n số rồi xóa m node cuối.",
    "pseudo": "Giữ n−m node đầu, cắt next của node cuối còn lại, giải phóng phần đuôi.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,m,x;Node*h=NULL;scanf(\"%d%d\",&n,&m);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);p->next=h;h=p;}\n int keep=n-m;Node*p=h;\n if(keep==0)h=NULL;\n else {for(int i=1;i<keep;i++)p=p->next;Node*q=p->next;p->next=NULL;p=q;}\n while(p){Node*q=p;p=p->next;free(q);}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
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
    "note": "Cắt một lần thay vì duyệt lại m lần, O(n)."
  },
  "dm": {
    "desc": "Thêm đầu n số; mỗi b xóa node đứng ngay sau node có giá trị b (nếu có).",
    "pseudo": "Tìm b; nếu node tồn tại và có next, lưu next rồi nối bỏ qua và giải phóng.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nvoid print(Node* h){for(Node*p=h;p;p=p->next) printf(\"%s%d\",p==h?\"\":\" \",p->data);puts(\"\");}\nint main(void){\n int n,m,x;Node*h=NULL;scanf(\"%d%d\",&n,&m);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);p->next=h;h=p;}\n for(int i=0;i<m;i++){scanf(\"%d\",&x);Node*p=h;while(p&&p->data!=x)p=p->next;\n if(p&&p->next){Node*q=p->next;p->next=q->next;free(q);}}\n print(h); while(h){Node*p=h;h=h->next;free(p);} return 0;\n}",
    "tests": [
      [
        "4 2\n8 4 1 9\n8 1",
        "9 1 8"
      ]
    ],
    "note": "Nếu b ở cuối/không tồn tại thì bỏ qua. Không dereference NULL."
  },
  "rt": {
    "desc": "Thêm cuối n số vào DSLK vòng rỗng.",
    "pseudo": "Dùng tail; p.next=head; tail.next=p; cập nhật tail.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nint main(void){int n,x;Node*h=NULL,*t=NULL;scanf(\"%d\",&n);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);if(!h){h=t=p;p->next=p;}else{p->next=h;t->next=p;t=p;}}\n if(h){t->next=NULL;for(Node*p=h;p;p=p->next)printf(\"%s%d\",p==h?\"\":\" \",p->data);while(h){Node*p=h;h=h->next;free(p);}}puts(\"\");return 0;}",
    "tests": [
      [
        "4\n2 6 7 9",
        "2 6 7 9"
      ]
    ],
    "note": "Cắt vòng trước khi giải phóng."
  },
  "rdh": {
    "desc": "Thêm đầu n số vào DSLK vòng, xóa đầu m lần.",
    "pseudo": "Dùng tail để cập nhật vòng O(1). Nếu chỉ còn một node, đặt head=tail=NULL.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nint main(void){int n,m,x;Node*h=NULL,*t=NULL;scanf(\"%d%d\",&n,&m);\n for(int i=0;i<n;i++){scanf(\"%d\",&x);Node*p=make(x);if(!h){h=t=p;p->next=p;}else{p->next=h;h=p;t->next=h;}}\n while(m--&&h){Node*p=h;if(h==t)h=t=NULL;else{h=h->next;t->next=h;}free(p);}\n if(h){t->next=NULL;for(Node*p=h;p;p=p->next)printf(\"%s%d\",p==h?\"\":\" \",p->data);while(h){Node*p=h;h=h->next;free(p);}}puts(\"\");return 0;}",
    "tests": [
      [
        "5 2\n2 6 7 9 8",
        "7 6 2"
      ]
    ],
    "note": "O(n+m); nhớ cập nhật tail.next."
  },
  "post": {
    "desc": "Cây nhị phân lưu mảng 0-based; -1 là node rỗng. In hậu thứ tự.",
    "pseudo": "Nếu ngoài mảng hoặc -1: return; duyệt trái; phải; in gốc.",
    "code": "#include <stdio.h>\nstatic int a[100005];\nvoid postOrder(int B[],int max_index,int pos){\n if(pos>=max_index || B[pos]==-1)return;\n postOrder(B,max_index,2*pos+1);\n postOrder(B,max_index,2*pos+2);\n printf(\"%d \",B[pos]);\n}\nint main(void){int n;scanf(\"%d\",&n);for(int i=0;i<n;i++)scanf(\"%d\",&a[i]);postOrder(a,n,0);puts(\"\");return 0;}",
    "tests": [
      [
        "4\n1 4 -1 5",
        "5 4 1"
      ]
    ],
    "note": "O(n). max_index ở đây là độ dài (cận trên loại trừ), không phải chỉ số cuối."
  },
  "finalpost": {
    "desc": "Câu 2: điền thân hàm postOrder và lời gọi còn thiếu trong khung đề.",
    "pseudo": "Duyệt trái → phải → gốc.",
    "code": "#include <stdio.h>\nstatic int a[100005];\nvoid postOrder(int B[],int max_index,int pos){\n if(pos>=max_index || B[pos]==-1)return;\n postOrder(B,max_index,2*pos+1);\n postOrder(B,max_index,2*pos+2);\n printf(\"%d \",B[pos]);\n}\nint main(void){int n;scanf(\"%d\",&n);for(int i=0;i<n;i++)scanf(\"%d\",&a[i]);postOrder(a,n,0);puts(\"\");return 0;}",
    "tests": [
      [
        "4\n1 4 -1 5",
        "5 4 1"
      ]
    ],
    "note": "Bản chạy độc lập để học; khi thi giữ nguyên khung đề. Trong main thêm postOrder(A,n,0); trước return; thân hàm kiểm tra pos>=max_index."
  },
  "bi": {
    "desc": "Chèn n số vào BST, bỏ giá trị trùng và in tiền thứ tự.",
    "pseudo": "Duyệt đến vị trí trống bằng so sánh; nếu bằng thì bỏ qua. Preorder: gốc, trái, phải.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data;struct Node*left,*right;}Node;\nNode* createNode(int data){Node*p=(Node*)malloc(sizeof(Node));if(!p)exit(1);p->data=data;p->left=p->right=NULL;return p;}\nNode* insert(Node*root,int x){Node**p=&root;while(*p){if(x==(*p)->data)return root;if(x<(*p)->data)p=&(*p)->left;else p=&(*p)->right;}*p=createNode(x);return root;}\nstatic Node* stack[100005];\nvoid preorder(Node*root){int top=0;if(root)stack[top++]=root;while(top){Node*p=stack[--top];printf(\"%d \",p->data);if(p->right)stack[top++]=p->right;if(p->left)stack[top++]=p->left;}}\nint main(void){int n,x;Node*root=NULL;scanf(\"%d\",&n);for(int i=0;i<n;i++){scanf(\"%d\",&x);root=insert(root,x);}preorder(root);puts(\"\");return 0;}",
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
    "note": "Chèn thường O(nh), xấu nhất O(n²) nếu cây lệch. Chưa xác minh AC giới hạn lớn; cần tối ưu nếu TLE."
  },
  "finalbst": {
    "desc": "Câu 3: hoàn thiện chương trình chèn BST không trùng và in preorder.",
    "pseudo": "Thêm hàm insert, preorder; gọi root=insert(root,data) trong for, preorder(root) sau for.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data;struct Node*left,*right;}Node;\nNode* createNode(int data){Node*p=(Node*)malloc(sizeof(Node));if(!p)exit(1);p->data=data;p->left=p->right=NULL;return p;}\nNode* insert(Node*root,int x){Node**p=&root;while(*p){if(x==(*p)->data)return root;if(x<(*p)->data)p=&(*p)->left;else p=&(*p)->right;}*p=createNode(x);return root;}\nstatic Node* stack[100005];\nvoid preorder(Node*root){int top=0;if(root)stack[top++]=root;while(top){Node*p=stack[--top];printf(\"%d \",p->data);if(p->right)stack[top++]=p->right;if(p->left)stack[top++]=p->left;}}\nint main(void){int n,x;Node*root=NULL;scanf(\"%d\",&n);for(int i=0;i<n;i++){scanf(\"%d\",&x);root=insert(root,x);}preorder(root);puts(\"\");return 0;}",
    "tests": [
      [
        "4\n4 3 1 9",
        "4 3 1 9"
      ]
    ],
    "note": "Bản độc lập để học, khi thi giữ nguyên khung đề. BST lệch có thể O(n²); chưa AC."
  },
  "belt": {
    "desc": "Câu 4: băng truyền tối đa 10 sản phẩm A-Z; thêm đầu và nếu đầy bỏ cuối; bắt buộc DSLK đơn.",
    "pseudo": "Mỗi ký tự: thêm đầu, tăng count; nếu count>10 tìm áp cuối và xóa cuối; in từ đầu.",
    "code": "#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node* next;} Node;\nNode* make(int x){Node* p=(Node*)malloc(sizeof(Node)); if(!p) exit(1); p->data=x;p->next=NULL;return p;}\nint main(void){int n,count=0;char x;Node*h=NULL;scanf(\"%d\",&n);\n for(int i=0;i<n;i++){scanf(\" %c\",&x);Node*p=make(x);p->next=h;h=p;count++;if(count>10){Node*q=h;while(q->next->next)q=q->next;free(q->next);q->next=NULL;count--;}}\n for(Node*p=h;p;p=p->next)printf(\"%s%c\",p==h?\"\":\" \",(char)p->data);puts(\"\");while(h){Node*p=h;h=h->next;free(p);}return 0;}",
    "tests": [
      [
        "14\nA B C D E F G H I J K L M N",
        "N M L K J I H G F E"
      ]
    ],
    "note": "Đọc ký tự bằng scanf(\" %c\") để bỏ qua khoảng trắng. O(n), vì sức chứa cố định 10."
  },
  "adler": {
    "desc": "Đọc n chuỗi không có khoảng trắng, mỗi chuỗi ≤100 ký tự. Tính Adler-32 cho từng chuỗi.",
    "pseudo": "a=1,b=0; cập nhật mod 65521 theo từng byte; in (b<<16)|a.",
    "code": "#include <stdio.h>\nunsigned long adler(const char*s){unsigned long a=1,b=0;for(int i=0;s[i];i++){a=(a+(unsigned char)s[i])%65521;b=(b+a)%65521;}return (b<<16)|a;}\nint main(void){int n;char s[101];scanf(\"%d\",&n);for(int i=0;i<n;i++){scanf(\"%100s\",s);printf(\"%s%lu\",i?\" \":\"\",adler(s));}puts(\"\");return 0;}",
    "tests": [
      [
        "4\ntoi\nkhong\nbiet\ngi",
        "44433741 105644568 67436965 20512977"
      ]
    ],
    "note": "Dùng unsigned, không nhầm biểu thức ghép hai phần 16-bit."
  }
};
