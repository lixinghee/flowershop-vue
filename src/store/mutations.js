
const mutations = {
    //修改vuex用户信息
    SET_USERINFO(state,obj){
        console.log('obj--->>>',obj);
        state.userInfo = obj
        console.log('state.userInfo--->',state.userInfo);
    }
}

export default mutations
