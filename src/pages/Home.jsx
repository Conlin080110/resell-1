import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h2>세종 지역 전자 · 의류 급처 리셀 플랫폼</h2>
      <p style={{ marginTop: 12 }}>
        이 페이지는 GitHub Pages에 올려도 404가 나지 않도록 <b>HashRouter</b>로 설정된 버전입니다.
      </p>
      <ul style={{ marginTop: 16 }}>
        <li>상단 메뉴의 &quot;매물 등록&quot;을 눌러 라우팅이 잘 되는지 확인해보세요.</li>
        <li>GitHub Pages URL은 대략 <code>https://아이디.github.io/sejong-resell/#/</code> 형태가 됩니다.</li>
      </ul>
      <p style={{ marginTop: 16 }}>
        실제 리셀 기능(Firebase 연동, 매물 리스트 등)은 나중에 여기에 붙이면 됩니다.
      </p>
      <Link to="/new" style={{ display: 'inline-block', marginTop: 24 }}>
        ➕ 매물 등록 페이지로 이동
      </Link>
    </div>
  )
}
