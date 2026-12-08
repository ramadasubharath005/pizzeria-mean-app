import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h2 class="text-center mb-4">Our story</h2>

    <p class="fs-5">
      We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page.
      Fans were given situations where they had to come up with wacky and fun excuses. The person
      with the best excuse won the Best Excuse Badge and won Pizzeria's vouchers. Their enthusiastic
      response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!
    </p>
    <p class="fs-5">
      Ever since we launched the Tastiest Pan Pizza, ever, people have not been able to resist the
      softest, cheesiest, crunchiest, butteriest Fresh Pan Pizza. They have been finding excuses at
      the most unexpected moments, just for a slice.
    </p>

    <div class="row align-items-center my-4">
      <div class="col-md-5">
        <img src="/images/story-ingredients.jpg" alt="Fresh ingredients"
             style="display:block; width:100%; max-width:300px; height:210px; object-fit:cover; margin:0 auto;" />
      </div>
      <div class="col-md-7">
        <h3>Ingredients</h3>
        <p class="fs-5">
          We're ruthless about goodness. We have no qualms about tearing up a day-old lettuce leaf
          (straight from the farm), or steaming a baby (carrot). Cut. Cut. Chop. Chop. Steam. Steam.
          Stir. Stir. While they're still young and fresh - that's our motto. It makes the kitchen
          a better place.

        </p>
      </div>
    </div>

    <div class="row align-items-center my-4">
      <div class="col-md-7">
        <h3>Our Chefs</h3>
        <p class="fs-5">
          They make sauces sing and salads dance. They create magic with skill, knowledge, passion,
          and stirring spoons (among other things). They make goodness so good, it doesn't know what
          to do with itself. We do though. We send it to you.
        </p>
      </div>
      <div class="col-md-5">
        <img src="/images/story-chef.jpg" alt="Our chef"
             style="display:block; width:100%; max-width:300px; height:210px; object-fit:cover; margin:0 auto;" />
      </div>
    </div>

<div class="row align-items-center my-4">
  <div class="col-md-5">
    <img src="/images/story-delivery.jpg" alt="Delivery timer"
         style="display:block; width:100%; max-width:300px; height:210px; object-fit:cover; margin:0 auto;" />
  </div>
  <div class="col-md-7">
    <h3>45 min delivery</h3>
    <p class="fs-5">
      We believe that great pizza tastes even better when it arrives fresh and hot.
      Our delivery team works hard to bring your favourite pizza straight to your
      doorstep within 45 minutes. From the moment your order is placed, we make sure
      every pizza is prepared with care, packed perfectly, and delivered on time.
      Enjoy delicious pizza, fresh ingredients, and happiness in every bite!
    </p>
  </div>
</div>
  `,
})
export class HomeComponent {}