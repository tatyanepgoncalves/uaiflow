import CloudPracticeContent from "@/components/private/aprendizagem/cloud-practice-content"
import { getUser } from "@/services/auth-service"


export default async function Aprendizagem() {
  const user = await getUser()
  const userId = user?.id || ""
 
  return (
    <CloudPracticeContent userId={userId} />
  )
}
