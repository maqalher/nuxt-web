export default defineNuxtRouteMiddleware((to, from) => {
    // console.log({to});
    // console.log({from});

    const { isLoggedIn, isAdmin } = useAuthentication()

    if (!isLoggedIn.value) {
        return navigateTo('/login')
    }

    if (to.path.startsWith('/dashboard') && !isAdmin.value) {
        return navigateTo('/')
    }
    
    return
})