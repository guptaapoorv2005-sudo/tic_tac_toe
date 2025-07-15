 
let matrix=[];
for(let i=0;i<3;i++){
    matrix[i]=[];
    for(let j=0;j<3;j++){
        matrix[i][j]=-1;
    }
}

const checkWin= (row, col)=>{
    for(let i=0;i<3;i++){
        if(matrix[row][i]!=matrix[row][col]){
            break;
        }
        if(i==2){
            return [row,-1];
        }
    }
    for(let i=0;i<3;i++){
        if(matrix[i][col]!=matrix[row][col]){
            break;
        }
        if(i==2){
            return [-1,col];
        }
    }
    if(row==col){
        for(let i=0;i<3;i++){
            if(matrix[i][i]!=matrix[row][col]){
                break;
            }
            if(i==2){
                return [0,0];
            }
        }
    }
    if((row==0 && col==2) || (row==1 && col==1) || (row==2 && col==0)){
        for(let i=0;i<3;i++){
            if(matrix[i][2-i]!=matrix[row][col]){
                break;
            }
            if(i==2){
                return [0,2];
            }
        }
    }
    return [];
}

const endgame=(winner)=>{
    document.querySelector("#grid").style.transform="scale(0)";
    if(winner==1){
        document.querySelector("#x-wins").style.transform="scale(1)";
    }
    else if(winner==0){
        document.querySelector("#o-wins").style.transform="scale(1)";
    }
    else if(winner==2){
        document.querySelector("#draw-wins").style.transform="scale(1)";
    }
}

let x=1;
let c=0;
let clicked=(e)=>{
    let box=e.target;
    let boxId=box.id;
    let row=boxId[3];
    let col=boxId[4];
    if(matrix[row][col]==-1 && x){
        x=0;
        box.innerText="X";
        box.classList.add("animate-text");
        c++;
        matrix[row][col]=1;
    }
    else if(matrix[row][col]==-1){
        x=1;
        box.innerText="O";
        box.classList.add("animate-text");
        c++;
        matrix[row][col]=0;
    }
    let arr= checkWin(row,col);
    if(arr.length!==0 && arr[1]==-1){
        let rowId=`#row${arr[0]}`;
        let rowLine=document.querySelector(rowId);
        rowLine.style.transform="scaleX(1)";
        x==0?endgame(1):endgame(0);
    }
    else if(arr.length!==0 && arr[0]==-1){
        let colId=`#col${arr[1]}`;
        let colLine=document.querySelector(colId);
        colLine.style.transform="scaleY(1)";
        x==0?endgame(1):endgame(0);
    }
    else if(arr.length!==0 && arr[1]==0){
        document.querySelector("#left-diag").style.transform="rotate(45deg) scale(1)";
        x==0?endgame(1):endgame(0);
    }
    else if(arr.length!==0 && arr[1]==2){
        document.querySelector("#right-diag").style.transform="rotate(-45deg) scale(1)";
        x==0?endgame(1):endgame(0);
    }
    else if(c==9){
        endgame(2);
    }
}

document.addEventListener("click",clicked);