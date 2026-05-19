import './globals.css'

// 这里的 metadata 会被 Google 爬虫第一时间抓取
export const metadata = {
  title: '🎉 趣味计算站 | 精致摸鱼计算器 & 垃圾快乐断舍离',
  description: '一款为当代职场人打造的趣味日常计算工具箱。包含精致摸鱼时薪计算器、奶茶断舍离小金库推算等功能，助你轻松解压，发现生活中的隐藏财富。',
  keywords: '摸鱼计算器, 时薪计算器, 奶茶断舍离, 趣味计算器, 薪资小偷, 真实时薪, Slacker Calculator, Salary Calculator',
  authors: [{ name: 'FunnyCalc Team' }],
  openGraph: {
    title: '🎉 趣味计算站 - 测测你的真实身价',
    description: '认真工作只能赚取薪水，疯狂摸鱼才能赚到身价！',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  )
}