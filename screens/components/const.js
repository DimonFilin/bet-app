
import swordsImage from '../../assets/games/swords.png';
import votesImage from '../../assets/games/votes.png';
import leadersImage from '../../assets/games/leaders.png';
import myaccountImage from '../../assets/games/myaccount.png';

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
        route: 'AddMoney',
    },
    {
        name: 'My account',
        icon: myaccountImage,
        route: 'MyAccount',
    }
];