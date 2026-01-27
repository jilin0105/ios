const TimePicker = (function() {
    const ITEM_HEIGHT = 40;
    const COLUMN_HEIGHT = 200;
    let timePickerModal, hourColumn, minuteColumn, secondColumn;
    let timePickerClearBtn, timePickerCancelBtn, timePickerSetBtn, targetInput;
    let currentSelectedTime = { h: 0, m: 0, s: 0 };
    const columnConfig = {
        hour: { max: 23, list: [], baseOffset: 0 },
        minute: { max: 59, list: [], baseOffset: 0 },
        second: { max: 59, list: [], baseOffset: 0 }
    };

    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    }

    function populateColumn(columnElement, type) {
        const { max } = columnConfig[type];
        const list = Array.from({length: max + 1}, (_, i) => i);
        columnConfig[type].list = list;
        columnElement.innerHTML = '';
        const loopData = [...list, ...list, ...list];
        for (let i = 0; i < 2; i++) {
            const div = document.createElement('div');
            div.className = 'number-item padding-spacer';
            columnElement.appendChild(div);
        }
        loopData.forEach(num => {
            const div = document.createElement('div');
            div.className = 'number-item';
            div.textContent = String(num).padStart(2, '0');
            div.dataset.value = num;
            columnElement.appendChild(div);
        });
        for (let i = 0; i < 2; i++) {
            const div = document.createElement('div');
            div.className = 'number-item padding-spacer';
            columnElement.appendChild(div);
        }
        columnConfig[type].baseOffset = (2 + list.length) * ITEM_HEIGHT;
        columnElement.scrollTop = columnConfig[type].baseOffset;
    }

    function scrollToValue(columnElement, value, type, behavior = 'auto') {
        const idx = columnConfig[type].list.indexOf(value);
        const offset = columnConfig[type].baseOffset + (idx * ITEM_HEIGHT) - 80;
        columnElement.scrollTo({ top: offset, behavior: behavior });
    }

    function updateActiveItem(columnElement, type) {
        const singleHeight = columnConfig[type].list.length * ITEM_HEIGHT;
        if (columnElement.scrollTop > columnConfig[type].baseOffset + singleHeight) columnElement.scrollTop -= singleHeight;
        if (columnElement.scrollTop < columnConfig[type].baseOffset - singleHeight) columnElement.scrollTop += singleHeight;
        
        const activeIdx = Math.round((columnElement.scrollTop + 80 - columnConfig[type].baseOffset) / ITEM_HEIGHT);
        const val = columnConfig[type].list[(activeIdx % columnConfig[type].list.length + columnConfig[type].list.length) % columnConfig[type].list.length];
        
        currentSelectedTime[type[0]] = val;
        Array.from(columnElement.children).forEach(el => {
            if (el.dataset.value == val) el.classList.add('active');
            else el.classList.remove('active');
        });
    }

    return {
        init: function(input) {
            targetInput = input;
            timePickerModal = document.getElementById('timePickerModal');
            hourColumn = document.getElementById('hourColumn');
            minuteColumn = document.getElementById('minuteColumn');
            secondColumn = document.getElementById('secondColumn');
            timePickerSetBtn = document.getElementById('timePickerSet');
            timePickerCancelBtn = document.getElementById('timePickerCancel');
            timePickerClearBtn = document.getElementById('timePickerClear');

            hourColumn.addEventListener('scroll', debounce(() => updateActiveItem(hourColumn, 'hour'), 100));
            minuteColumn.addEventListener('scroll', debounce(() => updateActiveItem(minuteColumn, 'minute'), 100));
            secondColumn.addEventListener('scroll', debounce(() => updateActiveItem(secondColumn, 'second'), 100));

            timePickerSetBtn.onclick = () => {
                targetInput.value = `${String(currentSelectedTime.h).padStart(2,'0')}:${String(currentSelectedTime.m).padStart(2,'0')}:${String(currentSelectedTime.s).padStart(2,'0')}`;
                timePickerModal.style.display = 'none';
            };
            timePickerCancelBtn.onclick = () => timePickerModal.style.display = 'none';
            timePickerClearBtn.onclick = () => { targetInput.value = ''; timePickerModal.style.display = 'none'; };
            targetInput.onclick = this.show;
        },
        show: function() {
            timePickerModal.style.display = 'flex';
            populateColumn(hourColumn, 'hour');
            populateColumn(minuteColumn, 'minute');
            populateColumn(secondColumn, 'second');
            const now = new Date(); // 此处 new Date() 在 iOS 上直接调用是正常的
            scrollToValue(hourColumn, now.getHours(), 'hour');
            scrollToValue(minuteColumn, now.getMinutes(), 'minute');
            scrollToValue(secondColumn, now.getSeconds(), 'second');
        }
    };
})();