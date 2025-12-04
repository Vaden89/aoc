import {readInputFile} from "../../../utils/index.ts"

const inputs = await readInputFile(import.meta.dir + "/input.txt")
const sanitizedInput = inputs.replace('\n', "")

function partOne(inputs: string[]): number{
  let sumOfInvalidIds = 0;

  inputs.forEach((element) => {
    const [start, end] = element.split("-")

    for (let i = Number(start); i < Number(end) + 1; i++){
      const strArr = String(i).split("")

      if(strArr.length % 2) continue

      const firstHalf = strArr.slice(0, Math.ceil((strArr.length / 2)))
      const secondHalf = strArr.slice(-Math.ceil(strArr.length /2))

      if(Number(firstHalf.join("")) === Number(secondHalf.join(""))){
        sumOfInvalidIds += i
      }
    }
  })
  
  return sumOfInvalidIds
}

function partTwo(inputs: string[]){
  let sumOfInvalidIds = 0;

  inputs.forEach(element => {
    const [start, end] = element.split("-")

    for (let i = Number(start); i < Number(end) + 1; i++){
      const strArr = i.toString().split("")
        
      const valueString = i.toString();
      if(/^(\d+)\1+$/.test(valueString)){
        sumOfInvalidIds += i
      }
    }
  })
  
  return sumOfInvalidIds
}


function main(){
  console.log(partTwo(sanitizedInput.split(",")))
}

main()
