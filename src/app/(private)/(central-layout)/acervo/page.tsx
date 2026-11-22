import ContentAcervo from "@/components/private/acervo/content-acervo"
import { getUser } from "@/services/auth-service"

export default async function Acervo() {
  const user = await getUser()
  const userSlug = user?.slug || ''

  if (!user || !userSlug) {
    // Handle case where user is not found
    return null
  }

  return (
    <ContentAcervo userSlug={userSlug} />
  )
}
