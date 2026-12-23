<script lang="ts">
    import type { PageProps } from "./$types";

    import BFDIE1Results from "$lib/assets/results/bfdie1.png";
    import BFDIE2Results from "$lib/assets/results/bfdie2.png";
    import BFDIE3Results from "$lib/assets/results/bfdie3.png";
    import BFDIE4Results from "$lib/assets/results/bfdie4.png";
    import BFDIE5Results from "$lib/assets/results/bfdie5.png";
    import BFDIE6Results from "$lib/assets/results/bfdie6.png";
    import BFDIE7Results from "$lib/assets/results/bfdie7.png";
    import BFDIE8Results from "$lib/assets/results/bfdie8.png";
    import BFDIE9Results from "$lib/assets/results/bfdie9.png";
    import BFDIETotalResults from "$lib/assets/results/bfdie_total.png";

    import TPOT25Results from "$lib/assets/results/tpot25.png";
    import TPOT26Results from "$lib/assets/results/tpot26.png";
</script>

<main class="m-auto flex flex-col gap-2 text-2xl text-white">
    <a href="/">GO BACK</a>

    <p>all of these are unconfirmed past results from the bracket counter.</p>
    <h1>BFB</h1>
    <p>Coming soon</p>
    <h1>BFDIE</h1>
    <p>
        <a href={BFDIE1Results}>BFDIE1</a>, <a href={BFDIE2Results}>BFDIE2</a>,
        <a href={BFDIE3Results}>BFDIE3</a>,
        <a href={BFDIE4Results}>BFDIE4</a>, <a href={BFDIE5Results}>BFDIE5</a>,
        <a href={BFDIE6Results}>BFDIE6</a>, <a href={BFDIE7Results}>BFDIE7</a>,
        <a href={BFDIE8Results}>BFDIE8</a>, <a href={BFDIE9Results}>BFDIE9</a>,
        <a href={BFDIETotalResults}>TOTAL</a>
    </p>

    <h1>TPOT</h1>
    <p>Older episodes coming soon!</p>
    <p><a href={TPOT25Results}>TPOT25</a></p>
    <p><a href={TPOT26Results}>TPOT26</a></p>
</main>

<style>
    h1 {
        text-align: center;
        font-weight: bold;
        font-size: var(--text-3xl);
    }
</style>
