import clientApi from '../constants/axios-instance'

export const getPostComment = async (id = null) => {
  try {
    return await clientApi.get(`/posts/${id}/comments`)
  } catch (error) {
    return error.message
  }
}
