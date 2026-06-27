 export const click = (item)=>{
    item.addEventListener('keydown',(event)=>{
        if(event.key ==="Enter"){
            item.click()
        }
    })
}

export const observeElement = (sectionElement)=>{
    const options = {threshold:1};
    const callback= (entries)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add("in-view");                
            }else{
                entry.target.classList.remove("in-view");
            }
        })
    }
    const observer = new IntersectionObserver(callback,options)
    sectionElement.forEach(element=>observer.observe(element))
}