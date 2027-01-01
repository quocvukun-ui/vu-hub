/* Original starter practice content; not an official JLPT question bank. */
window.VU_ACADEMY = {
words: `N5|Chào hỏi|おはようございます|おはようございます|Chào buổi sáng
N5|Chào hỏi|こんにちは|こんにちは|Xin chào
N5|Chào hỏi|ありがとうございます|ありがとうございます|Xin cảm ơn
N5|Chào hỏi|すみません|すみません|Xin lỗi / xin phép
N5|Chào hỏi|お願いします|おねがいします|Xin vui lòng
N5|Sinh hoạt|学校|がっこう|Trường học
N5|Sinh hoạt|会社|かいしゃ|Công ty
N5|Sinh hoạt|仕事|しごと|Công việc
N5|Sinh hoạt|時間|じかん|Thời gian
N5|Sinh hoạt|電車|でんしゃ|Tàu điện
N5|Sinh hoạt|駅|えき|Nhà ga
N5|Sinh hoạt|水|みず|Nước
N5|Sinh hoạt|食べる|たべる|Ăn
N5|Sinh hoạt|飲む|のむ|Uống
N5|Sinh hoạt|行く|いく|Đi
N5|Sinh hoạt|来る|くる|Đến
N5|Sinh hoạt|帰る|かえる|Về
N5|Sinh hoạt|見る|みる|Nhìn / xem
N5|Sinh hoạt|聞く|きく|Nghe / hỏi
N5|Sinh hoạt|読む|よむ|Đọc
N5|Sinh hoạt|書く|かく|Viết
N5|Sinh hoạt|勉強する|べんきょうする|Học
N5|Sinh hoạt|起きる|おきる|Thức dậy
N5|Sinh hoạt|寝る|ねる|Ngủ
N4|Công việc|準備|じゅんび|Chuẩn bị
N4|Công việc|連絡|れんらく|Liên lạc
N4|Công việc|説明|せつめい|Giải thích
N4|Công việc|確認|かくにん|Xác nhận
N4|Công việc|安全|あんぜん|An toàn
N4|Công việc|危険|きけん|Nguy hiểm
N4|Công việc|経験|けいけん|Kinh nghiệm
N4|Công việc|予定|よてい|Dự định / lịch
N4|Công việc|必要|ひつよう|Cần thiết
N4|Công việc|直す|なおす|Sửa chữa
N4|Công việc|動く|うごく|Chuyển động
N4|Công việc|止まる|とまる|Dừng lại
N4|Công việc|続ける|つづける|Tiếp tục
N4|Công việc|間に合う|まにあう|Kịp giờ
N3|Công việc|報告|ほうこく|Báo cáo
N3|Công việc|改善|かいぜん|Cải thiện
N3|Công việc|原因|げんいん|Nguyên nhân
N3|Công việc|結果|けっか|Kết quả
N3|Công việc|故障|こしょう|Hỏng hóc
N3|Công việc|手順|てじゅん|Trình tự thao tác
N3|Công việc|効率|こうりつ|Hiệu suất
N3|Công việc|責任|せきにん|Trách nhiệm
Auto|Ô tô|自動車|じどうしゃ|Ô tô
Auto|Ô tô|電気自動車|でんきじどうしゃ|Ô tô điện
Auto|Ô tô|エンジン|エンジン|Động cơ
Auto|Ô tô|バッテリー|バッテリー|Ắc quy / pin
Auto|Ô tô|ブレーキ|ブレーキ|Phanh
Auto|Ô tô|タイヤ|タイヤ|Lốp xe
Auto|Ô tô|点検|てんけん|Kiểm tra
Auto|Ô tô|整備|せいび|Bảo dưỡng
Auto|Ô tô|交換|こうかん|Thay thế
Auto|Ô tô|工具|こうぐ|Dụng cụ
Auto|Ô tô|部品|ぶひん|Linh kiện
Auto|Ô tô|配線|はいせん|Dây điện
Auto|Ô tô|電圧|でんあつ|Điện áp
Auto|Ô tô|電流|でんりゅう|Dòng điện
Auto|Ô tô|充電|じゅうでん|Sạc điện
Auto|Ô tô|絶縁|ぜつえん|Cách điện
Auto|Ô tô|異音|いおん|Tiếng động bất thường
Auto|Ô tô|漏れ|もれ|Rò rỉ
Auto|Ô tô|冷却|れいきゃく|Làm mát
Auto|Ô tô|診断|しんだん|Chẩn đoán`.split('\n').map((s,i)=>{let [level,topic,jp,reading,vi]=s.split('|');return {id:'v'+i,level,topic,jp,reading,vi}}),
grammar:`N5|A は B です|A là B|私は学生です。|Tôi là học sinh.
N5|A は B じゃありません|A không phải B|私は先生じゃありません。|Tôi không phải giáo viên.
N5|〜ですか|Câu hỏi lịch sự|これは本ですか。|Đây là sách phải không?
N5|〜の〜|Sở hữu / bổ nghĩa danh từ|これは私の車です。|Đây là xe của tôi.
N5|〜を〜ます|Tân ngữ trực tiếp|水を飲みます。|Tôi uống nước.
N5|〜に行きます|Đích đến|学校に行きます。|Tôi đi đến trường.
N5|〜で〜ます|Địa điểm hành động|工場で働きます。|Tôi làm việc ở nhà máy.
N5|〜と〜|Cùng với|友達と勉強します。|Tôi học cùng bạn.
N5|〜てください|Hãy làm...|待ってください。|Xin hãy đợi.
N5|〜てもいいです|Được phép|ここに座ってもいいです。|Được phép ngồi đây.
N5|〜てはいけません|Không được phép|ここで写真を撮ってはいけません。|Không được chụp ảnh ở đây.
N5|〜たいです|Muốn làm|日本へ行きたいです。|Tôi muốn đi Nhật.
N4|〜ながら|Vừa... vừa...|音楽を聞きながら勉強します。|Tôi vừa nghe nhạc vừa học.
N4|〜たことがあります|Đã từng|日本料理を食べたことがあります。|Tôi từng ăn món Nhật.
N4|〜なければなりません|Phải làm|毎日勉強しなければなりません。|Tôi phải học mỗi ngày.
N4|〜なくてもいいです|Không cần làm|明日来なくてもいいです。|Ngày mai không cần đến.
N4|〜つもりです|Dự định|来年日本へ行くつもりです。|Tôi dự định đi Nhật năm sau.
N4|〜ようになります|Dần trở nên có thể|日本語が話せるようになりました。|Tôi đã có thể nói tiếng Nhật.
N4|〜前に|Trước khi|仕事の前に確認します。|Tôi kiểm tra trước khi làm việc.
N4|〜たあとで|Sau khi|点検したあとで報告します。|Tôi báo cáo sau khi kiểm tra.
N3|〜ために|Để / vì mục đích|日本で働くために勉強しています。|Tôi đang học để làm việc ở Nhật.
N3|〜ように|Để có thể / tránh|忘れないようにメモします。|Tôi ghi chú để không quên.
N3|〜ばかり|Vừa mới (thể た)|作業が終わったばかりです。|Công việc vừa mới xong.
N3|〜によって|Tùy theo / bởi|車種によって部品が違います。|Linh kiện khác tùy loại xe.`.split('\n').map((s,i)=>{let [level,jp,vi,example,translation]=s.split('|');return {id:'g'+i,level,jp,vi,example,translation}}),
kanji:`日|ひ・にち|Ngày / mặt trời|日本
月|つき・げつ|Tháng / mặt trăng|月曜日
火|ひ・か|Lửa|火曜日
水|みず・すい|Nước|水曜日
木|き・もく|Cây|木曜日
金|かね・きん|Tiền / kim loại|金曜日
土|つち・ど|Đất|土曜日
人|ひと・じん|Người|日本人
車|くるま・しゃ|Xe|自動車
電|でん|Điện|電車
学|まなぶ・がく|Học|学校
校|こう|Trường|学校
時|とき・じ|Giờ|時間
間|あいだ・かん|Khoảng|時間
上|うえ・じょう|Trên|上手
下|した・か|Dưới|地下
山|やま・さん|Núi|富士山
川|かわ・せん|Sông|川
口|くち・こう|Miệng|入口
目|め・もく|Mắt|目的
手|て・しゅ|Tay|手順
足|あし・そく|Chân|足
入|はいる・にゅう|Vào|入口
出|でる・しゅつ|Ra|出口
見|みる・けん|Nhìn|見学
聞|きく・ぶん|Nghe|新聞
読|よむ・どく|Đọc|読書
書|かく・しょ|Viết|書類
食|たべる・しょく|Ăn|食事
飲|のむ・いん|Uống|飲料
行|いく・こう|Đi|旅行
来|くる・らい|Đến|来年`.split('\n').map((s,i)=>{let [jp,reading,vi,example]=s.split('|');return {id:'k'+i,jp,reading,vi,example,level:'N5'}}),
dialogues:[['Chào hỏi tại xưởng','おはようございます。今日もよろしくお願いします。','Chào buổi sáng. Hôm nay cũng mong được giúp đỡ.'],['Hỏi công việc','今日は何をしますか。','Hôm nay làm gì ạ?'],['Xin hướng dẫn','もう一度説明していただけますか。','Anh/chị có thể giải thích lại một lần nữa không?'],['Xác nhận dụng cụ','この工具を使ってもいいですか。','Tôi có thể dùng dụng cụ này không?'],['Báo cáo kiểm tra','点検が終わりました。','Việc kiểm tra đã hoàn tất.'],['Báo lỗi','ブレーキから異音がします。','Có tiếng động lạ từ phanh.'],['An toàn','作業の前に安全を確認します。','Tôi xác nhận an toàn trước khi làm việc.'],['Phỏng vấn','自動車の整備を勉強しています。','Tôi đang học bảo dưỡng ô tô.']].map(([topic,jp,vi],i)=>({id:'d'+i,topic,jp,vi})),
english:`Daily|Good morning|Chào buổi sáng
Daily|Thank you|Cảm ơn
Daily|Could you help me?|Bạn có thể giúp tôi không?
Daily|I am learning Japanese.|Tôi đang học tiếng Nhật.
Daily|I would like to improve.|Tôi muốn cải thiện.
Work|schedule|Lịch trình
Work|deadline|Hạn chót
Work|report|Báo cáo
Work|experience|Kinh nghiệm
Work|safety|An toàn
Automotive|brake|Phanh
Automotive|battery|Ắc quy / pin
Automotive|engine|Động cơ
Automotive|tire|Lốp xe
Automotive|maintenance|Bảo dưỡng
Automotive|inspection|Kiểm tra
Automotive|voltage|Điện áp
Automotive|current|Dòng điện
Automotive|replace|Thay thế
Automotive|tool|Dụng cụ`.split('\n').map((s,i)=>{let [topic,jp,vi]=s.split('|');return {id:'e'+i,topic,jp,vi}})
};
