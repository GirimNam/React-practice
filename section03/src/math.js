//계산 기능을 모아둔 math 모듈
function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

//CJS :Common JS 모듈 시스템
//module.exports = {//공용객체
  //  add : add, //뒤쪽이 add함수, add만 써도 됨
    //sub : sub
//}

//ESm ES 모듈 시스템
//"type": "module" package.json에 추가 입력
//이렇게 하면 CJs 작동이 안됨

export{add, sub}; //이렇게 안하고 함수 앞에 export 붙여도 됨

export default function multifly(a, b){ //대표하는 함수가 됨
    return a * b;
}