import React from 'react'
import './footer.scss'
/*
    * 公用footer
*/
function Footer(){
    return(
        <div className="foot-warp">
            <div className="f-cont">
                <ul>
                    <li>
                        <span>条款</span>
                        <a>
                        用户注册协议</a>
                        <a>支持者协议</a>
                        <a>众筹协议</a>
                    </li>
                    <li>
                        <span>关于</span>
                        <a>
                        关于我们</a>
                        <a>联系我们</a>
                    </li>
                    <li>
                        <span>支持</span>
                        <a>
                        常见问题</a>
                        <a>结算以及退款流程</a>
                    </li>
                    <li>
                        <span>关注DAPP</span>
                        <a>
                        关于我们</a>
                        <a>联系我们</a>
                    </li>
                </ul>
                <p className="f-dec">© 2004-2018 www.dapp.com.cn All Rights Reserved. 版权所有</p>
            </div>
        </div>
    )
}
export default Footer