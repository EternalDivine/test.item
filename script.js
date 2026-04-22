let date = new Date();
let time = date.getHours();
        let resultDate = '';
        switch(date.getDay()){
            case 1:
                resultDate = 'Bugungi kun <span>Dushanbe</span>';
            break;
            case 2:
                resultDate = 'Bugungi kun <span>Seshanbe</span>';
            break;
            case 3:
                resultDate = 'Bugungi kun <span>Chorshanbe</span>';
            break;
            case 4:
                resultDate = 'Bugungi kun <span>Payshanbe</span>';
            break;
            case 5:
                resultDate = 'Bugungi kun <span>Juma</span>';
            break;
            case 6:
                resultDate = 'Bugungi kun <span>Shanba</span>';
            break;
            case 7:
                resultDate = 'Bugungi kun <span>Yakshanba</span>';
            break;
            case 0:
                resultDate = 'Bugungi kun <span>Yakshanba</span>';
            break;
            default : resultDate = '<span>Xato!</span>';
        }
        if(time <= 11){
            document.querySelector('b').innerHTML = `<span>Hayrli tong</span>`;
        }
        else if(time <= 15){
            document.querySelector('b').innerHTML = `<span>Hayrli kun</span>`;
        }
        else if(time <= 19){
            document.querySelector('b').innerHTML = `<span>Hayrli kech</span>`;
        }
        else if(time <= 23){
            document.querySelector('b').innerHTML = `<span>Hayrli tun</span>`;
        }
        else{
            document.querySelector('b').innerHTML = `<span>Xato!</span>`;
        }
        function tim(){
            let date = new Date();
            document.querySelector('i').innerHTML = `soat ${time}:${date.getMinutes()}:${date.getSeconds()}`;
    }
            setInterval(tim,1000)
        document.querySelector('h1').innerHTML = resultDate;
        