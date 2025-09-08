'use script';

let cars = {
    model: 'BMW',
    manufacturer: 'Germany',
    year: 2022,
    speed: 100,
    type: 'Sedan',
    color: 'black',
    'tank volume': 70,
    'fuel consumption': 10,
    'engine capacity': 3.0,

showCarsInfo: function () {
for (let key in cars) {
    if (typeof cars[key] !== 'function') {
    console.log(`${key} : ${cars[key]}`);
    } else if (typeof cars[key] === 'function') {
        console.log(`${key} : function`);
    }
}
},

addNameDriver: function (name) {
    return cars.driver = name;
},

checkNameDriver: function(name) {
    return cars.driver === name;
},

calculateTimeDistance: function() {
    let distance = +prompt('Введите расстояние в км:');
    let time = (distance / cars.speed).toFixed(2);
    if (time > 4) {
        let rest = Math.floor(time / 4);
        return (+time + rest).toFixed(2);
    }
    return time;
},

calculateFuelDistance: function() {
    let distance = +prompt('Введите расстояние в км:');
    return (distance / 100 * cars['fuel consumption']).toFixed(2);
}

};

// let showCarsInfo = function () {
//     for (let key in cars) {
//         console.log(`${key} : ${cars[key]}`);
//     }
// }

// let addNameDriver = function (name) {
//     return cars.driver = name;
// }
cars.addNameDriver('Max');

// let checkNameDriver = function(name) {
//     return cars.driver === name;
// }
console.log(cars.checkNameDriver('Max'));
console.log(cars.checkNameDriver('Helen'));

// let calculateTimeDistance = function() {
//     let distance = +prompt('Введите расстояние в км:');
//     let time = (distance / cars.speed).toFixed(2);
//     if (time > 4) {
//         let rest = Math.floor(time / 4);
//         return (+time + rest).toFixed(2);
//     }
//     return time;
// }
alert( `Время в пути: ${cars.calculateTimeDistance()} часов. Из них ${Math.floor(cars.calculateTimeDistance() / 4)} часов на перерыв`  );



// let calculateFuelDistance = function() {
//     let distance = prompt('Введите расстояние в км:');
//     return (distance / 100 * cars['fuel consumption']).toFixed(2);
// }
alert( `Расход топлива: ${cars.calculateFuelDistance()} liters` );


cars.showCarsInfo();




let time = {
    hours: 2,
    minutes: 36,
    seconds: 45,

    showTime: function() {
        let showTime = document.getElementById('time');
        showTime.innerText = `Время выполнения задания: ${time.hours} : ${time.minutes} : ${time.seconds}`;
        for (let key in time) {
            if (typeof time[key] !== 'function') {
                console.log(`${key} : ${time[key]}`);
            } else if (typeof time[key] === 'function') {
                console.log(`${key} : function`);
            }
        }

        // let newTime = new Date;
        let showNewTime = document.getElementById('newTime');
        function updateRealTime() {
            const now = new Date();
            showNewTime.textContent = `Реальное время: ${now.getHours()} : ${now.getMinutes()} : ${now.getSeconds()}`;
        }
        updateRealTime();

        setInterval(updateRealTime, 1000);
    }
}

time.showTime();
