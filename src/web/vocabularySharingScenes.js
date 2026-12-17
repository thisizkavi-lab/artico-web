// Lesson 07 annotation maps use the original vocabulary keys, not the words
// printed on our fictional examples. The same keys serve the dictionary and audio.
export const sharingScenes = {
  card: [
    { id: 'company', terms: ['company name'], note: ['The company is where Maya works: Alder & Field Studio.', '会社名は Maya の勤務先、Alder & Field Studio です。'] },
    { id: 'card', terms: ['business card'], note: ['A small card you give someone so they can contact you.', '連絡先を伝えるために人に渡す小さなカードです。'] },
    { id: 'name', terms: ['name'], note: ['Maya Elise Chen is her full name. Dr. is a title, not part of her name.', 'Maya Elise Chen がフルネームです。Dr. は敬称で、名前の一部ではありません。'] },
    { id: 'title', terms: ['title'], note: ['Dr. goes before her name. It is a title, not her job title.', 'Dr. は名前の前に置く敬称です。職名ではありません。'] },
    { id: 'first', terms: ['first name'], note: ['Maya is the name she goes by in conversation.', 'Maya は、会話で普段使う名前（名）です。'] },
    { id: 'middle', terms: ['middle name'], note: ['Elise is between her given and family names. Not everyone has a middle name.', 'Elise は名と姓の間にあります。ミドルネームがない人もいます。'] },
    { id: 'last', terms: ['last name'], note: ['Chen is her family name. This card uses given-name-first order.', 'Chen は姓です。この名刺では名が先に来ています。'] },
    { id: 'job', terms: ['job title'], note: ['Research Director tells you what Maya does at the company.', 'Research Director は、Maya の会社での役職名です。'] },
    { id: 'contact', terms: ['contact'], note: ['Contact information tells you how to reach her: by phone or email.', '連絡先を見れば、電話やメールで Maya に連絡できます。'] },
    { id: 'phone', terms: ['cell phone number', 'mobile number'], note: ['Both describe the same number. In the U.S., people often say cell phone number.', 'どちらも携帯電話の番号です。米国では cell phone number がよく使われます。'] },
    { id: 'address', terms: ['email address'], note: ['This is where messages for Maya are addressed. It is not a password.', 'Maya 宛のメールを送るためのアドレスです。パスワードとは別です。'] },
  ],
  access: [
    { id: 'username', terms: ['username'], note: ['This is the name the site uses to identify an account. It can differ from an email address.', 'サイトがアカウントを識別するための名前です。メールアドレスとは異なることがあります。'] },
    { id: 'password', terms: ['password'], note: ['The dots stand in for a private password. There is no editable field in this example.', '● は非公開のパスワードを表しています。この例には入力欄はありません。'] },
  ],
  email: [
    { id: 'email', terms: ['email'], note: ['The whole message, from the address lines to the signature, is an email.', '宛先から署名までを含むメッセージ全体がメールです。'] },
    { id: 'inbox', terms: ['inbox'], note: ['Messages you receive arrive here.', '受信したメールがここに届きます。'] },
    { id: 'draft', terms: ['draft'], note: ['A message saved before you send it.', '送信前に保存したメールです。'] },
    { id: 'outbox', terms: ['outbox'], note: ['Mail waiting to go out. An outbox is not the same as a Sent folder.', '送信待ちのメールが入ります。送信済みフォルダーとは別です。'] },
    { id: 'junk', terms: ['junk mail', 'spam'], note: ['Unwanted mail often lands here. In email, junk mail and spam often refer to the same messages.', '不要なメールがよくここに入ります。メールでは junk mail と spam が同じものを指すことがあります。'] },
    { id: 'address', terms: ['email address'], reference: true, note: ['From shows the sender’s email address. To shows the email addresses of the people receiving the message.', 'From は差出人、To は受信する人のメールアドレスです。'] },
    { id: 'subject', terms: ['subject'], note: ['A short line that tells the reader what the message is about.', 'メールの用件を短く伝える一行です。'] },
    { id: 'link', terms: ['link'], note: ['Text that normally opens another page. This example only points out the word.', '通常は別のページを開く文字です。この例では言葉だけを示します。'] },
    { id: 'signature', terms: ['signature'], note: ['The name and contact details at the end of an email.', 'メールの末尾に入れる名前や連絡先です。'] },
    { id: 'attachment', terms: ['attachment'], note: ['A file included with a message rather than written in the body.', '本文とは別にメールに付けるファイルです。'] },
    { id: 'reply', terms: ['reply'], note: ['Answer the sender of a message.', 'メールを送った人に返事をします。'] },
    { id: 'reply-all', terms: ['reply all'], note: ['Answer the sender and the other people on the message.', '差出人と、メールの宛先に入っているほかの人にも返信します。'] },
    { id: 'forward', terms: ['forward (email action)'], label: 'forward', note: ['Send a message you received to a new person.', '受け取ったメールを別の人に送ります。'] },
    { id: 'send', terms: ['send'], note: ['Deliver the message to the people on the To line.', 'To に書かれている宛先へメールを送ります。'] },
    { id: 'delete', terms: ['delete'], note: ['Remove a message. Many mail apps move it to Trash first.', 'メールを削除します。多くのメールアプリでは、まずごみ箱に入ります。'] },
  ],
}

export const sharingExamples = {
  name: 'Dr. Maya Elise Chen',
  company: 'Alder & Field Studio',
  address: 'maya@alderfield.example',
  recipients: ['jo@harbor.example', 'mina@harbor.example'],
  phone: '+1 (202) 555‑0146',
  username: 'maya.chen',
  password: '••••••••',
}
