
export default defineEventHandler(async (event) => {
    // console.log(getRequestURL(event));

    if (!event.path.startsWith('/api/admin')){
        return
    }

    const session = await requireUserSession(event) // sesion requerida
    // const session = await getUserSession(event) // sesion opcional
    const hasAdminRole = session.user.roles.includes('admin')

    if(!hasAdminRole) {
        throw createError({
            statusCode: 401,
            message: `Unauthorized`
        })
    }

    return
    
})