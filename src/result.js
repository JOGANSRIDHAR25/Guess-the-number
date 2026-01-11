export default function Result({random,term}){
    let result;
    if(term){
    if(term>random){
        result ='Higher'
    }
    else if(term<random){
        result = 'Lower'
    }
    else if(term == random){
        result="Correct Answer🤩🎉"
    }
    else{
        result = 'invalid input'
    }
}
    return(
        <>
        <h3>you Guessed : {result}</h3>
        </>
    )
}