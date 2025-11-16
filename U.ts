// Add your code here
let index = 1
enum Choice {
    hide,
    show
}
//%color="#6B8068"
//%icon=""
//%weight=70
namespace currency {
let sprites: Sprite[] = []
let text = null
let num = 0
let image = "$"
let nums : number[] = []
    //%
    export class Money { }
//%block="set $mySprite currency to $n"
//%blockSetVariable=Wallet
//%mySprite.shadow=variables_get
//%mySprite.defl=mySprite
//%group=Create
export function wallet(mySprite: Sprite, n: number): Money {
    mySprite.data = ("Money","$" + n)
   text =  scene.createRenderable(10, function(target, camera) {
target.print(convertToText("" + mySprite.data("Money",n)), mySprite.x - 5, mySprite.top - 10)
target.print(convertToText(""), mySprite.x + 5, mySprite.bottom + 10)
    });
    nums.push(n)
    sprites.push(mySprite)
    index++
    return undefined;
}
//%block="$e $mySprite currency"
//%mySprite.shadow=variables_get
//%group=Hide/Show
//%mySprite.defl=mySprite
export function hide(mySprite: Sprite,e:Choice): void {
    let index = sprites.indexOf(mySprite)
      if (index !== -1) {
            if (e === 0) {
mySprite.data = (" ")
            }else if (e === 1) {
mySprite.data = ("$" + nums[sprites.indexOf(mySprite)])
            }
      }
}
    //%block="get $mySprite currency"
    //%mySprite.shadow=variables_get
    //%group=Get
    //%mySprite.defl=mySprite
    export function get(mySprite: Sprite): number {
        let index = sprites.indexOf(mySprite)
        if (index !== -1) {   
        }
        return nums[sprites.indexOf(mySprite)]
    }

    //%block="Change $mySprite currency by $n"
    //%mySprite.shadow=variables_get
    //%group=Change
    //%mySprite.defl=mySprite
    export function Change(mySprite: Sprite,n:number): void {
        let index = sprites.indexOf(mySprite)
        if (index !== -1) {
            nums[sprites.indexOf(mySprite)] += n
            mySprite.data = ("$" + nums[sprites.indexOf(mySprite)]) 
        }
    }
    //%block="set $mySprite currency by $n"
    //%mySprite.shadow=variables_get
    //%group=Change
    //%mySprite.defl=mySprite
    export function set(mySprite: Sprite, n: number): void {
        let index = sprites.indexOf(mySprite)
        if (index !== -1) {
            mySprite.data = ("$" + n)
        }
    }
}
