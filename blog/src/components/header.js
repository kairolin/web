import React from 'react'
import './header.scss'
import logo from '../logo.svg'
/*
    * 公用头部
*/
function Header(){
    return(
        <div className="head-warp">
            <header className="blog-head">
                <div className="left-con">1</div>
                <div className="hed-right">发现项目<span><img src={logo} /></span></div>
            </header>
        </div>
    )
}
export default Header