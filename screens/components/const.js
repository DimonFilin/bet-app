
import swordsImage from '../../assets/icons/swords.png';
import votesImage from '../../assets/icons/votes.png';
import leadersImage from '../../assets/icons/leaders.png';
import myaccountImage from '../../assets/icons/myaccount.png';

export const tabs = [
    {   
        name: 'Play',
        icon: swordsImage,
        route: 'Matches',
    },
    {
        name: 'My votes',
        icon: votesImage,
        route: 'Bets',
    },
    {
        name: 'Leaderboard',
        icon: leadersImage,
        route: 'InProgress',
    },
    {
        name: 'My account',
        icon: myaccountImage,
        route: 'MyAccount',
    }
];