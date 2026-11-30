

import { showfolderThree } from "../ui/showFolderThree.js"

export async function fileClick(){
     const fileTree=  document.getElementById("fileTree")
     fileTree.addEventListener('click',(e)=>{

     const file= e.target.closest('.folder')
     if(file){
        console.log('ok haha')
        const childern= file.querySelector('.folder-children')
         childern.classList.toggle('hidden')
         const owner= childern.dataset.owner
         const path= childern.dataset.path
         const repo= childern.dataset.path
         
         showfolderThree(childern,{owner,repo,path})
         
     }else{
        return 
     }

     })
}