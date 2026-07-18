import{test, expect,Locator} from "@playwright/test";

test("Verify multiple pages are available with all data", async ({page})=>{

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    let hasMorePage=true;

    while(hasMorePage){
    const rows:Locator[]= await page.locator('#example tbody tr').all();
    for(let row of rows){
        console.log(await row.innerText());
    }

    const nextButton:Locator= page.locator("button[aria-label='Next']");
    const isDisable= await nextButton.getAttribute('class');

    if(isDisable?.includes('disabled')){
        hasMorePage=false;
    }else{
       await nextButton.click();
    }
}
})

test.only("verify filter and count row",async ({page})=>{
   await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    
   const dropDown:Locator= page.locator('#dt-length-0');
   await dropDown.selectOption('25');

   const rows= page.locator('#example tbody tr').all();

   expect((await rows).length).toBe(25);
 await  page.waitForTimeout(5000);
})

test("verify record is available in table",async ({page})=>{
   await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

   const searchBox:Locator= page.locator('#dt-search-0');
   await searchBox.fill('Jennifer Acosta');

    const rows:Locator[]= await page.locator('#example tbody tr').all();

    if((rows).length>=1){
        let isMatched=true;

        for(const row of rows){
         const  text:string=await row.innerText();
         if(text.includes('Jennifer Acosta')){
            isMatched=true;
            break;
         }
        
        }
        expect(isMatched).toBeTruthy(); // or expect(isMatched).toBe(true);
    }
    else{
            console.log("Record Not Found");
         }
})