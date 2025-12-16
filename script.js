document.addEventListener("DOMContentLoaded", () => {
    const block3 = document.querySelector('.main-top');     // Блок 3
    const block4 = document.querySelector('.right');        // Блок 4
    const block5 = document.querySelector('.main');         // Блок 5
    const block6 = document.querySelector('.left-bottom');  // Блок 6
    const blockX = document.querySelector('.x');            // Блок 'x'

    if (block4.innerHTML.trim() === "") {
        block4.innerHTML = "<p>текст для перевірки капіталізації (блок 4)</p>";
    }

    
    // ЗАВДАННЯ 1: Поміняти місцями контент блоків «3» та «6»
    
    function swapBlocks() {
        const content3 = block3.innerHTML;
        const content6 = block6.innerHTML;

        block3.innerHTML = content6;
        block6.innerHTML = content3;
        
    }
    swapBlocks();

    
    // ЗАВДАННЯ 2: Площа трапеції (вивести в Блок «5»)
    
    function calculateTrapezoidArea() {

        const a = 10; 
        const b = 14; 
        const h = 8;  

        const area = ((a + b) / 2) * h;
        
        const resultBlock = document.createElement('div');
        resultBlock.style.marginTop = "15px";
        resultBlock.style.borderTop = "1px solid #333";
        resultBlock.innerHTML = `<strong>Площа трапеції:</strong> ${area} (a=${a}, b=${b}, h=${h})`;
        

        block5.appendChild(resultBlock);
    }
    calculateTrapezoidArea();

    
    // ЗАВДАННЯ 3: Дільники числа + Cookies (Форма в Блок «5»)
    
    
    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    function eraseCookie(name) {
        document.cookie = name + '=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    }


    const savedResult = getCookie("divisorsResult");

    if (savedResult) {
        // а) Кукі є -> діалогове вікно з питанням
        const userConfirm = confirm(`Збережені дані (дільники): ${savedResult}.\nЗберегти ці дані?`);

        if (userConfirm) {
            // б) Підтвердження -> інформування про перезавантаження
            alert("Cookies наявні. Будь ласка, перезавантажте сторінку для оновлення.");
        } else {
            // в) Відмова -> видалення кукі і перезавантаження
            eraseCookie("divisorsResult");
            location.reload();
        }
    } else {
        // Куків немає -> виводимо форму в блок 5
        const formDiv = document.createElement('div');
        formDiv.innerHTML = `
            <br>
            <label>Число для дільників: <input type="number" id="numInput" min="1"></label>
            <button id="btnCalc">Знайти</button>
        `;
        block5.appendChild(formDiv);

        document.getElementById('btnCalc').addEventListener('click', () => {
            const num = parseInt(document.getElementById('numInput').value);
            if (!num || num < 1) {
                alert("Введіть натуральне число!");
                return;
            }


            let divisors = [];
            for (let i = 1; i <= num; i++) {
                if (num % i === 0) divisors.push(i);
            }
            const resStr = divisors.join(", ");


            alert(`Дільники числа ${num}: ${resStr}`);
            setCookie("divisorsResult", resStr, 1); // зберігаємо на 1 день
            
            alert("Результат збережено в Cookies.");
            location.reload(); 
        });
    }

    
    // ЗАВДАННЯ 4: Capitalize (Перші літери) + LocalStorage + Радіокнопка
    
    
    const radioContainer = document.createElement('div');
    radioContainer.style.marginTop = "10px";
    radioContainer.innerHTML = `
        <label style="cursor: pointer; background: #eee; padding: 5px; border-radius: 5px;">
            <input type="radio" id="capitalizeRadio" name="textStyle"> 
            Верхній регістр перших літер у блоці «4»
        </label>
    `;
    block5.appendChild(radioContainer);

    const radioBtn = document.getElementById('capitalizeRadio');

    function applyCapitalization() {
        block4.style.textTransform = 'capitalize';
    }

    if (localStorage.getItem('capitalizeState') === 'true') {
        radioBtn.checked = true;
        applyCapitalization();
    }

    radioBtn.addEventListener('change', function() {
        if (this.checked) {
            applyCapitalization();
            localStorage.setItem('capitalizeState', 'true');
        }
    });

    
    // ЗАВДАННЯ 5: Додавання зображень в Блок «4» (Клік на «x»)
    
    
    function renderImage(url) {
        const wrapper = document.createElement('div');
        wrapper.style.marginBottom = "15px";
        wrapper.className = "img-wrapper";

        const img = document.createElement('img');
        img.src = url;
        img.style.maxWidth = "100%";
        img.style.display = "block";
        img.style.border = "2px solid #228B22";

        const removeBtn = document.createElement('button');
        removeBtn.innerText = "Видалити зображення";
        removeBtn.style.marginTop = "5px";
        removeBtn.style.background = "#ffcccc";
        removeBtn.onclick = () => {
            // г) Видалення зображення з екрану та localStorage
            wrapper.remove();
            removeImageFromStorage(url);
        };

        wrapper.appendChild(img);
        wrapper.appendChild(removeBtn);
        block4.appendChild(wrapper);
    }

    function addImageToStorage(url) {
        let images = JSON.parse(localStorage.getItem('gallery') || "[]");
        images.push(url);
        localStorage.setItem('gallery', JSON.stringify(images));
    }

    function removeImageFromStorage(urlToRemove) {
        let images = JSON.parse(localStorage.getItem('gallery') || "[]");
        
        images = images.filter(url => url !== urlToRemove);
        localStorage.setItem('gallery', JSON.stringify(images));
    }

    const savedImages = JSON.parse(localStorage.getItem('gallery') || "[]");
    savedImages.forEach(url => renderImage(url));


    // а) Подія кліку на 'x'
    blockX.style.cursor = "pointer";
    blockX.addEventListener('click', () => {
        if (document.getElementById('imgForm')) return;

        const imgForm = document.createElement('div');
        imgForm.id = "imgForm";
        imgForm.style.border = "2px dashed #333";
        imgForm.style.padding = "10px";
        imgForm.style.marginTop = "10px";
        imgForm.innerHTML = `
            <h4>Додати зображення в Блок 4</h4>
            <input type="text" id="imgUrl" placeholder="URL картинки" style="width: 70%">
            <button id="addImgBtn">Додати та зберегти</button>
        `;
        block5.appendChild(imgForm);

        // в) Обробка кнопки додавання
        document.getElementById('addImgBtn').addEventListener('click', () => {
            const url = document.getElementById('imgUrl').value;
            if (url) {
                renderImage(url);
                addImageToStorage(url);
                document.getElementById('imgUrl').value = ""; 
            } else {
                alert("Введіть URL!");
            }
        });
    });
});