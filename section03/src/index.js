//const {add, sub} = require("./math");//객체 형태로 내보내진 값들을 반환하게 됨
//구조분해할당

//import mul, {add, sub} from "./math.js"; 이렇게 한 번에 가져오기
import mul from "./math.js";
import{add, sub} from "./math.js";

//console.log(add(1,2));
//console.log(sub(1,2));
//console.log(mul(2,3));
//node + 경로(경로 주의) -> 자바스크립트 실행 가능

//"start": "node src/index.js" -> package.json 파일에(scripts라는 기능을 이용해서)
//일일이 경로 설정을 해줄 수 없어서 시작되는 매크로를 만들어줌

import randomColor from "randomcolor";

const color = randomColor();
console.log(color);