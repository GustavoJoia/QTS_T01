function ir(rendaMensal){
    if((rendaMensal>=0)&&(rendaMensal<=5000)){
        return "isento";
    } else if((rendaMensal>5000)&&(rendaMensal<=5500)){
        return "Desconto de 75%";
    } else if((rendaMensal>5500)&&(rendaMensal<=6000)){
        return "Desconto de 50%";
    } else if((rendaMensal>6000)&&(rendaMensal<=6500)){
        return "Desconto de 25%";
    } else if((rendaMensal>6500)&&(rendaMensal<=7350)){
        return "Desconto de 10%";
    } else if(rendaMensal>7350){
        return "Alíquota de 27.5%";
    } else if(rendaMensal<0){
        return "Renda inválida";
    }
}

module.exports = ir;