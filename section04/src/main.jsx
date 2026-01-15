import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render( //인수로 전달받은 html요소를 리액트의 루트로 만들어줌+랜더링
  <StrictMode> 
    <App /> 
  </StrictMode>,
)//<App /> 이걸 랜더링, 앱 컴포넌트를 랜더링 -> App.jsx의 App 컴포넌트가 리턴하는 html 내용을 .render함수를 통해 화면에 랜더링되도록
//이 파일이 다시 index.html파일에서 불러가서 화면에 표시됨
