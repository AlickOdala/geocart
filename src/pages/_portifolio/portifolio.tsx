import React,{lazy}from "react"

const AdsPage = lazy(()=>import("./section/ourwork"))

interface PortifolioProps{
ads?:boolean
                                }

const Portifolio =({ads}:PortifolioProps)=>{
    if(ads) return <AdsPage/>
}

export default Portifolio