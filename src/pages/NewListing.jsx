import { Link } from 'react-router-dom'

export default function NewListing() {
  return (
    <div>
      <h2>매물 등록 (샘플 페이지)</h2>
      <p style={{ marginTop: 12 }}>
        여기에는 나중에 제목, 가격, 카테고리, 지역, 설명, 사진 업로드 등 폼을 만들면 됩니다.
      </p>
      <p style={{ marginTop: 12 }}>
        지금은 라우팅과 GitHub Pages 404 문제 해결이 잘 되었는지만 확인하면 돼요.
      </p>
      <Link to="/" style={{ display: 'inline-block', marginTop: 24 }}>
        ⬅ 홈으로 돌아가기
      </Link>
    </div>
  )
}
