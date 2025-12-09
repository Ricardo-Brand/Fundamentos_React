import If from './If';

const UserInfo = (props) => {
    const user = props.user || {}

    return (
        <div>
            <If test={user && user.name}>
                <h2>Welcome, {user.name}!</h2>
            </If>
            <If test={!user || !user.name}>
                <h2>Welcome, Guest!</h2>
            </If>
        </div>
    )
}

export default UserInfo;