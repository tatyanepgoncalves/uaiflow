import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export default async function Dashboard() {
  const user = await getUser()

  const userSlug = user?.slug || ''
  const userName = user?.name || 'aprendiz'

  return <DashboardContent userName={userName} userSlug={userSlug} />
}

/* Background+Shadow */

/* Auto layout */
display: flex
flex - direction
: row
justify - content
: center
align - items
: center
padding:
0px
isolation: isolate

width:
80px
height:
80px

background: linear - gradient(135deg, #7209B7 0%, #540BAC 54.17%, #3A0CA3 100%)
box - shadow
: inset 0px 2px 4px rgba(0, 0, 0, 0.05)
border - radius
: 16px

/* Inside auto layout */
flex: none
order: 0
flex - grow
: 0

/* Gradient */

position: absolute
left:
0px
right:
0px
top:
0px
bottom:
0px

background: linear -
  gradient(45deg, rgba(247, 37, 133, 0.2) 0%, rgba(247, 37, 133, 0) 100%)

/* Inside auto layout */
flex: none
order: 0
flex - grow
: 0
z - index
: 0

/* Container */

/* Auto layout */
display: flex
flex - direction
: row
justify - content
: center
align - items
: center
padding:
0px
isolation: isolate

width:
39.62px
height:
39.83px

/* Inside auto layout */
flex: none
order: 1
flex - grow
: 0
z - index
: 1

/* Container */

/* Auto layout */
display: flex
flex - direction
: column
align - items
: center
padding:
0px

width:
39.62px
height:
39.83px

/* Inside auto layout */
flex: none
order: 0
flex - grow
: 0
z - index
: 0

/* Icon */

width:
39.62px
height:
39.83px

background: #FFFFFF

/* Inside auto layout */
flex: none
order: 0
flex - grow
: 0

/* Container */

/* Auto layout */
display: flex
flex - direction
: column
align - items
: center
padding:
0px

position: absolute
width:
14.67px
height:
14.67px
right: -4.4px
top: -4px

/* Inside auto layout */
flex: none
order: 1
flex - grow
: 0
z - index
: 1

/* Icon */

width:
14.67px
height:
14.67px

background: #F72585

/* Inside auto layout */
flex: none
order: 0
flex - grow
: 0
