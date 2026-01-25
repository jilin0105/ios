// timePicker.js
const TimePicker = (function() {
    const ITEM_HEIGHT = 40; // Height of a single number item in px (must match CSS)
    const COLUMN_HEIGHT = 200; // Total visible height of a column in px (e.g., 5 * ITEM_HEIGHT, must match CSS)

    let timePickerModal;
    let hourColumn, minuteColumn, secondColumn;
    let timePickerClearBtn, timePickerCancelBtn, timePickerSetBtn;
    let targetInput; // The input element that triggers the picker and receives the value

    let currentSelectedTime = { h: 0, m: 0, s: 0 };
    // 存储各列数据配置（最大值、数据列表、当前滚动偏移量基准）
    const columnConfig = {
        hour: { max: 23, list: [], baseOffset: 0 },
        minute: { max: 59, list: [], baseOffset: 0 },
        second: { max: 59, list: [], baseOffset: 0 }
    };

    // Helper function to debounce scroll events
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // 生成列数据列表（0到max）
    function generateDataList(max) {
        const list = [];
        for (let i = 0; i <= max; i++) {
            list.push(i);
        }
        return list;
    }

    // Function to populate a single column with numbers (循环填充，支持无限滚动)
    function populateColumn(columnElement, type) {
        const { max } = columnConfig[type];
        columnConfig[type].list = generateDataList(max);
        columnElement.innerHTML = '';

        const numVisibleItems = COLUMN_HEIGHT / ITEM_HEIGHT;
        const paddingItemsNeeded = Math.floor(numVisibleItems / 2);
        // 生成3组完整数据（上下各1组，中间1组，实现循环视觉效果）
        const loopData = [...columnConfig[type].list, ...columnConfig[type].list, ...columnConfig[type].list];

        // 顶部占位
        for (let i = 0; i < paddingItemsNeeded; i++) {
            const paddingDiv = document.createElement('div');
            paddingDiv.classList.add('number-item', 'padding-spacer');
            columnElement.appendChild(paddingDiv);
        }

        // 填充循环数据
        loopData.forEach(num => {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('number-item');
            numberDiv.textContent = String(num).padStart(2, '0');
            numberDiv.dataset.value = num;
            columnElement.appendChild(numberDiv);
        });

        // 底部占位
        for (let i = 0; i < paddingItemsNeeded; i++) {
            const paddingDiv = document.createElement('div');
            paddingDiv.classList.add('number-item', 'padding-spacer');
            columnElement.appendChild(paddingDiv);
        }

        // 初始化基准偏移量（中间组数据的起始位置）
        columnConfig[type].baseOffset = (paddingItemsNeeded + columnConfig[type].list.length) * ITEM_HEIGHT;
        // 设置初始滚动位置到中间组
        columnElement.scrollTop = columnConfig[type].baseOffset;
    }

    // Function to scroll a column to a specific value, centering it
    function scrollToValue(columnElement, value, type, behavior = 'auto') {
        const { list, baseOffset } = columnConfig[type];
        const itemIndex = list.findIndex(item => item === value);
        if (itemIndex === -1) return;

        // 目标位置：基准偏移量 + 目标项索引*高度 - 可视区域居中偏移
        const scrollOffset = baseOffset + (itemIndex * ITEM_HEIGHT) - ((COLUMN_HEIGHT / 2) - (ITEM_HEIGHT / 2));
        columnElement.scrollTo({ top: scrollOffset, behavior: behavior });
    }

    // 滚动位置校准（实现无限循环）
    function adjustScrollPosition(columnElement, type) {
        const { list, baseOffset } = columnConfig[type];
        const singleLoopHeight = list.length * ITEM_HEIGHT;
        const currentScroll = columnElement.scrollTop;

        // 滚动超过中间组下限，重置到中间组上限（向下循环）
        if (currentScroll > baseOffset + singleLoopHeight) {
            columnElement.scrollTop = currentScroll - singleLoopHeight;
        }
        // 滚动低于中间组上限，重置到中间组下限（向上循环）
        if (currentScroll < baseOffset - singleLoopHeight) {
            columnElement.scrollTop = currentScroll + singleLoopHeight;
        }
    }

    // Function to update the active class and currentSelectedTime based on scroll position
    function updateActiveItem(columnElement, type) {
        // 先校准滚动位置，实现循环
        adjustScrollPosition(columnElement, type);
        
        const { list, baseOffset } = columnConfig[type];
        const scrollTop = columnElement.scrollTop;
        const centerOffset = (COLUMN_HEIGHT / 2) - (ITEM_HEIGHT / 2); // Offset from viewport top to centered item's top
        
        // Calculate the absolute pixel position of the top of the visually centered item
        const centeredItemTop = scrollTop + centerOffset;

        // Determine the overall index of the centered item within the entire scrollable content
        const overallItemIndex = Math.round(centeredItemTop / ITEM_HEIGHT);

        // Calculate the index relative to the start of the middle loop's data
        // baseOffset corresponds to the scrollTop value when the first item of the middle loop is at the top of the viewport.
        // The number of items before the middle loop's data starts is (baseOffset / ITEM_HEIGHT)
        const itemsBeforeMiddleLoop = baseOffset / ITEM_HEIGHT;
        let activeIndexInLoop = overallItemIndex - itemsBeforeMiddleLoop;

        // Ensure activeIndex is within the bounds of the list and wraps correctly (handles negative results from modulo)
        activeIndexInLoop = (activeIndexInLoop % list.length + list.length) % list.length;
        
        const activeValue = list[activeIndexInLoop];

        // 更新选中样式
        const children = Array.from(columnElement.children).filter(el => !el.classList.contains('padding-spacer'));
        children.forEach(item => item.classList.remove('active'));
        // 找到所有对应值的项，给中间组的项加active（避免多组数据重复选中）
        const activeItems = children.filter(item => item.dataset.value == activeValue);
        // Assuming there are three loops, the middle loop's item is at index 1 in the filtered activeItems array
        if (activeItems.length >= 3) activeItems[1].classList.add('active');

        // 更新当前选中时间
        if (type === 'hour') {
            currentSelectedTime.h = activeValue;
        } else if (type === 'minute') {
            currentSelectedTime.m = activeValue;
        } else if (type === 'second') {
            currentSelectedTime.s = activeValue;
        }
    }

    const debouncedUpdateHour = debounce(() => updateActiveItem(hourColumn, 'hour'), 150);
    const debouncedUpdateMinute = debounce(() => updateActiveItem(minuteColumn, 'minute'), 150);
    const debouncedUpdateSecond = debounce(() => updateActiveItem(secondColumn, 'second'), 150);

    // Function to show the time picker modal
    function show() {
        if (!timePickerModal) {
            console.error("TimePicker not initialized. Call TimePicker.init() first.");
            return;
        }
        timePickerModal.style.display = 'flex';

        populateColumn(hourColumn, 'hour');
        populateColumn(minuteColumn, 'minute');
        populateColumn(secondColumn, 'second');

        // Determine initial time to display from targetInput or current system time
        const timeValue = targetInput ? targetInput.value : '';
        let h, m, s;
        if (timeValue && timeValue.match(/^\d{2}:\d{2}:\d{2}$/)) {
            [h, m, s] = timeValue.split(':').map(Number);
        } else {
            const now = new Date();
            h = now.getHours();
            m = now.getMinutes();
            s = now.getSeconds();
        }
        
        currentSelectedTime.h = h;
        currentSelectedTime.m = m;
        currentSelectedTime.s = s;

        scrollToValue(hourColumn, h, 'hour', 'auto');
        scrollToValue(minuteColumn, m, 'minute', 'auto');
        scrollToValue(secondColumn, s, 'second', 'auto');

        setTimeout(() => {
            updateActiveItem(hourColumn, 'hour');
            updateActiveItem(minuteColumn, 'minute');
            updateActiveItem(secondColumn, 'second');
        }, 50);
    }

    // Function to hide the time picker modal
    function hide() {
        if (timePickerModal) {
            timePickerModal.style.display = 'none';
        }
    }

    // Event listener for clicking on a number in the picker column
    function handleColumnClick(event, type) {
        const clickedItem = event.target.closest('.number-item:not(.padding-spacer)');
        if (clickedItem) {
            const newValue = parseInt(clickedItem.dataset.value, 10);
            let columnElement;
            if (type === 'hour') columnElement = hourColumn;
            else if (type === 'minute') columnElement = minuteColumn;
            else columnElement = secondColumn;

            scrollToValue(columnElement, newValue, type, 'smooth');
            setTimeout(() => updateActiveItem(columnElement, type), 150);
        }
    }

    // Public API to get the currently selected time as HH:MM:SS string
    function getSelectedTime() {
        return `${String(currentSelectedTime.h).padStart(2, '0')}:${String(currentSelectedTime.m).padStart(2, '0')}:${String(currentSelectedTime.s).padStart(2, '0')}`;
    }

    // Initialization function for the TimePicker
    function init(inputElement) {
        timePickerModal = document.getElementById('timePickerModal');
        hourColumn = document.getElementById('hourColumn');
        minuteColumn = document.getElementById('minuteColumn');
        secondColumn = document.getElementById('secondColumn');
        timePickerClearBtn = document.getElementById('timePickerClear');
        timePickerCancelBtn = document.getElementById('timePickerCancel');
        timePickerSetBtn = document.getElementById('timePickerSet');
        targetInput = inputElement; // Store the target input element

        // Attach event listeners
        hourColumn.addEventListener('click', (e) => handleColumnClick(e, 'hour'));
        minuteColumn.addEventListener('click', (e) => handleColumnClick(e, 'minute'));
        secondColumn.addEventListener('click', (e) => handleColumnClick(e, 'second'));

        hourColumn.addEventListener('scroll', debouncedUpdateHour);
        minuteColumn.addEventListener('scroll', debouncedUpdateMinute);
        secondColumn.addEventListener('scroll', debouncedUpdateSecond);

        timePickerCancelBtn.addEventListener('click', hide);
        timePickerClearBtn.addEventListener('click', function() {
            if (targetInput) targetInput.value = '';
            hide();
        });
        timePickerSetBtn.addEventListener('click', function() {
            if (targetInput) targetInput.value = getSelectedTime();
            hide();
        });

        // Make the target input read-only and attach click to show picker
        if (targetInput) {
            targetInput.readOnly = true;
            targetInput.style.cursor = 'pointer';
            targetInput.addEventListener('click', show);
        }
    }

    // Expose public methods
    return {
        init: init,
        show: show,
        hide: hide,
        getSelectedTime: getSelectedTime
    };
})();