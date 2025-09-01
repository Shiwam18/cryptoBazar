import { useSession } from "next-auth/react"
import Profile from "../components/profile/Profile"
import getUserData from "../../actions/getUserData"
import { useParams } from "next/navigation"
const ProfilePage = () => {

    return(
        <section className="profile-padding">
            <Profile />
        </section>
    )

} 

export default ProfilePage