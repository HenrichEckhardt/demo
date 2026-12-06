function initJoinForms(root = document) {
    root.querySelectorAll('form[data-url="join_form"]').forEach(form => {
        if (form.dataset.joinInitialized) return;
        form.dataset.joinInitialized = 'true';

        const dealerData = JSON.parse(form.getAttribute('data-dealer-regions') || '{}');
        const deliveryBlock = form.querySelector('[data-delivery-block]');
        const dealerBlock = form.querySelector('[data-dealer-block]');
        const dealerContainer = form.querySelector('[data-dealers-container]');
        const dealerTemplate = form.querySelector('[data-dealer-template]');
        const bakuOnlyFields = form.querySelector('[data-baku-only-fields]');
        const isBakuInput = form.querySelector('[data-is-baku]');

        function handleSelection(item) {
            const delivery = item.getAttribute('data-delivery');
            const hasDelivery = delivery === '1' || delivery === 'true';

            deliveryBlock.classList.add('card-hide');
            dealerBlock.classList.add('card-hide');
            bakuOnlyFields.classList.add('card-hide');
            dealerContainer.innerHTML = '';
            deliveryBlock.querySelector('input').value = hasDelivery;
            isBakuInput.value = hasDelivery ? '1' : '0';

            if (hasDelivery) {
                deliveryBlock.classList.remove('card-hide');
                bakuOnlyFields.classList.remove('card-hide');
            } else {
                const dealers = dealerData[item.textContent.trim()];
                if (Array.isArray(dealers) && dealers.length) {
                    dealers.forEach(dealer => {
                        const clone = dealerTemplate.content.cloneNode(true);
                        clone.querySelector('[data-dealer-name]').textContent = dealer.name || 'Name Undefined';
                        clone.querySelector('[data-dealer-address]').textContent = dealer.address || 'Address Undefined';
                        clone.querySelector('[data-dealer-schedule]').textContent = dealer.schedule || 'Schedule Undefined';
                        clone.querySelector('[data-dealer-phone]').textContent = dealer.phone || 'Phone Undefined';
                        dealerContainer.appendChild(clone);
                    });
                    dealerBlock.classList.remove('card-hide');
                }
            }
        }

        form.querySelectorAll('[data-delivery]').forEach(item => {
            if (item.classList.contains('selected')) handleSelection(item);
            item.addEventListener('click', () => {
                if (!item.classList.contains('disabled')) handleSelection(item);
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', () => initJoinForms());
